import { reactive, ref, watch, nextTick } from 'vue'
import { collection, doc, setDoc, deleteDoc, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db, isFirebaseConfigured } from './firebase'
import { user, localMode } from './auth'
import { navigate, route } from './router'
import { playScreen } from './screen'
import { resolveTemplate } from './templates'

// All resumes the user has built — synced with Firebase Firestore when signed in,
// or stored in localStorage when running in local-only mode.
const KEY = 'resumes'
const LEGACY_KEY = 'resume-data'

export const sample = () => ({
  fullName: 'Sok Dara',
  title: 'Frontend Developer',
  photo: '',
  email: 'sokdara@example.com',
  phone: '+855 12 345 678',
  address: 'Phnom Penh, Cambodia',
  website: 'sokdara.dev',
  summary: 'Passionate frontend developer with 4+ years of experience building clean, accessible web apps for Cambodian businesses. A strong team player who loves learning new tools.',
  experience: [
    { company: 'Angkor Tech', role: 'Senior Frontend Developer', start: '2022', end: 'Present', details: 'Lead a team of 4 developers.\nBuilt Vue.js dashboards for banking clients.\nImproved page load speed by 40%.' },
    { company: 'Mekong Digital', role: 'Web Developer', start: '2020', end: '2022', details: 'Built responsive websites for local SMEs.\nIntegrated ABA PayWay and Wing payments.' },
  ],
  education: [
    { school: 'Royal University of Phnom Penh', degree: 'B.Sc. Computer Science', start: '2016', end: '2020', details: 'GPA 3.6 / 4.0' },
    { school: 'Sisowath High School', degree: 'High School Diploma', start: '2013', end: '2016', details: '' },
  ],
  skills: [
    { name: 'Vue.js', rating: 5 }, { name: 'JavaScript', rating: 5 }, { name: 'HTML & CSS', rating: 4 },
    { name: 'Node.js', rating: 3 }, { name: 'UI Design', rating: 3 },
  ],
  languages: [
    { name: 'Khmer', level: 'Native', rating: 5 }, { name: 'English', level: 'Fluent', rating: 4 }, { name: 'French', level: 'Basic', rating: 2 },
  ],
  awards: [{ year: '2023', title: 'Best Web App – Cambodia ICT Awards', details: 'Recognised for a mobile banking dashboard.' }],
  projects: [
    { name: 'Khmer Resume Studio', tech: 'Vue 3, Vite, CSS', status: 'In Progress', link: 'github.com/sokdara/khmer-resume', details: 'Open-source bilingual Khmer & English resume builder.\nSupports print-ready A4 templates and cloud sync.' },
  ],
  references: [{ name: 'Chan Sophea', position: 'CTO', company: 'Angkor Tech', phone: '+855 98 765 432', email: 'sophea@angkortech.com' }],
  hobbies: 'Reading, Football, Traveling',
})

export const blank = () => ({
  fullName: '', title: '', photo: '', email: '', phone: '', address: '', website: '', summary: '',
  experience: [{ company: '', role: '', start: '', end: '', details: '' }],
  education: [{ school: '', degree: '', start: '', end: '', details: '' }],
  skills: [], languages: [], awards: [], projects: [], references: [], hobbies: '', attachments: [],
})

function normalize(d) {
  const b = blank()
  const out = { ...(d || {}) }
  for (const k in b) if (out[k] == null) out[k] = b[k]
  if (typeof out.skills === 'string') {
    out.skills = out.skills.split(',').map(s => s.trim()).filter(Boolean).map(name => ({ name, rating: 4 }))
  }
  return out
}

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
const clone = v => JSON.parse(JSON.stringify(v))

function make(data, template = 'Elegant', name = '') {
  const now = Date.now()
  return { id: uid(), name, template: resolveTemplate(template), createdAt: now, updatedAt: now, data: normalize(data) }
}

function loadLocal() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY))
    if (Array.isArray(list)) return list.map(r => ({ ...r, template: resolveTemplate(r.template), data: normalize(r.data) }))
  } catch {}
  try {
    const old = JSON.parse(localStorage.getItem(LEGACY_KEY))
    if (old) return [make(old, localStorage.getItem('resume-template') || 'Elegant')]
  } catch {}
  return []
}

function saveLocal() {
  try {
    localStorage.setItem(KEY, JSON.stringify(resumes))
    syncStatus.value = 'saved'
    syncError.value = ''
  } catch (err) {
    console.error('Local save failed:', err)
    syncStatus.value = 'error'
    syncError.value = 'Your changes are not saved: this browser’s storage is full. Remove an attachment or an old resume.'
  }
}

export const resumes = reactive([])
export const resumesLoading = ref(false)
export const syncStatus = ref('saved') // 'saved' | 'saving' | 'error'
export const syncError = ref('')

function formatFirestoreError(err) {
  const code = err?.code || ''
  if (code === 'permission-denied') {
    return 'Firestore permission denied. In Firebase Console → Firestore Database → Rules, publish the rules from firestore.rules.'
  }
  if (code === 'not-found' || (err?.message || '').includes('database (default) does not exist')) {
    return 'Firestore database not found. Create a "(default)" Firestore Database in Firebase Console.'
  }
  if (code === 'unavailable') {
    return 'Cannot reach Firestore (network/offline). Check your internet connection or ad-blocker.'
  }
  return err?.message || 'Firestore sync failed.'
}

const isCloud = () => Boolean(isFirebaseConfigured && db && user.value?.uid)
const resumeDoc = (userId, id) => doc(db, 'users', userId, 'resumes', id)

let unsubscribe = null
const pendingTimers = new Map()
const inFlightWrites = new Map()

function replaceResumes(list) {
  resumes.splice(0, resumes.length, ...list)
}

async function writeToCloud(r) {
  if (!isCloud()) return
  syncStatus.value = 'saving'
  syncError.value = ''
  inFlightWrites.set(r.id, (inFlightWrites.get(r.id) || 0) + 1)
  try {
    await setDoc(resumeDoc(user.value.uid, r.id), clone(r))
    if (pendingTimers.size === 0 && inFlightWrites.size <= 1) syncStatus.value = 'saved'
  } catch (err) {
    console.error('Firestore save failed:', err)
    syncStatus.value = 'error'
    syncError.value = formatFirestoreError(err)
  } finally {
    const next = (inFlightWrites.get(r.id) || 1) - 1
    if (next <= 0) inFlightWrites.delete(r.id)
    else inFlightWrites.set(r.id, next)
    if (pendingTimers.size === 0 && inFlightWrites.size === 0 && syncStatus.value === 'saving') {
      syncStatus.value = 'saved'
    }
  }
}

export function saveResume(r) {
  if (!r) return
  if (!isCloud()) {
    saveLocal()
    return
  }
  syncStatus.value = 'saving'
  clearTimeout(pendingTimers.get(r.id))
  const timer = setTimeout(async () => {
    pendingTimers.delete(r.id)
    await writeToCloud(r)
  }, 500)
  pendingTimers.set(r.id, timer)
}

// Subscribe to Firestore when signed in; fall back to localStorage in local mode.
watch(
  [user, localMode],
  ([u, isLocal]) => {
    if (unsubscribe) {
      unsubscribe()
      unsubscribe = null
    }
    for (const t of pendingTimers.values()) clearTimeout(t)
    pendingTimers.clear()
    inFlightWrites.clear()

    if (isFirebaseConfigured && db && u?.uid) {
      resumesLoading.value = true
      syncError.value = ''
      let migrated = false
      const q = query(collection(db, 'users', u.uid, 'resumes'), orderBy('updatedAt', 'desc'))
      unsubscribe = onSnapshot(
        q,
        snap => {
          syncError.value = ''
          const docs = snap.docs.map(d => {
            const raw = d.data()
            return {
              ...raw,
              id: d.id,
              template: resolveTemplate(raw.template),
              data: normalize(raw.data),
            }
          })

          // One-time automatic migration of existing local resumes on first cloud sign-in
          if (!migrated && docs.length === 0) {
            migrated = true
            const localItems = loadLocal()
            if (localItems.length) {
              localItems.forEach(item => writeToCloud(item))
              localStorage.removeItem(KEY)
              localStorage.removeItem(LEGACY_KEY)
            }
          }
          migrated = true

          // Preserve any item currently being edited with a pending, in-flight, or newer local write
          const merged = docs.map(d => {
            const existing = resumes.find(x => x.id === d.id)
            if (
              existing &&
              (pendingTimers.has(d.id) || inFlightWrites.has(d.id) || existing.updatedAt > (d.updatedAt || 0))
            ) {
              return existing
            }
            return d
          })
          replaceResumes(merged)
          resumesLoading.value = false
          if (pendingTimers.size === 0 && inFlightWrites.size === 0) syncStatus.value = 'saved'
        },
        err => {
          console.error('Firestore listener error:', err)
          resumesLoading.value = false
          syncStatus.value = 'error'
          syncError.value = formatFirestoreError(err)
        },
      )
    } else if (isLocal || !isFirebaseConfigured) {
      replaceResumes(loadLocal())
      resumesLoading.value = false
      syncStatus.value = 'saved'
    } else {
      replaceResumes([])
      resumesLoading.value = false
    }
  },
  { immediate: true },
)

export const getResume = id => resumes.find(r => r.id === id)

export function createResume(template = 'Elegant', data = blank()) {
  const r = make(data, template)
  resumes.unshift(r)
  if (isCloud()) writeToCloud(r)
  else saveLocal()
  return r.id
}

// Start a resume from a template. If sign-in is needed first, hold the draft until it's done.
let heldDraft = null
export function startDraft(template, data) {
  if (!user.value && !localMode.value) {
    heldDraft = { template, data }
    return navigate('/login')
  }
  playScreen({ kind: 'create', template, data })
  navigate(`/dashboard/edit/${createResume(template, data)}`)
}

// Called after sign-in: open the held draft, or stay on the dashboard page they asked for.
export async function resumeAfterSignIn() {
  const draft = heldDraft
  heldDraft = null
  if (!draft) return route.value.startsWith('/dashboard') ? undefined : navigate('/dashboard')
  if (!localMode.value && !user.value) {
    await new Promise(done => {
      const stop = watch(user, u => { if (u) { stop(); done() } })
    })
  }
  await nextTick() // let the storage watcher switch to this account first
  startDraft(draft.template, draft.data)
}

export function duplicateResume(id) {
  const src = getResume(id)
  if (!src) return
  const r = make(clone(src.data), src.template, src.name ? `${src.name} (copy)` : '')
  resumes.unshift(r)
  if (isCloud()) writeToCloud(r)
  else saveLocal()
  return r.id
}

export function removeResume(id) {
  const i = resumes.findIndex(r => r.id === id)
  if (i !== -1) resumes.splice(i, 1)
  clearTimeout(pendingTimers.get(id))
  pendingTimers.delete(id)
  if (isCloud()) {
    deleteDoc(resumeDoc(user.value.uid, id)).catch(err => {
      console.error('Firestore delete failed:', err)
      syncStatus.value = 'error'
      syncError.value = formatFirestoreError(err)
    })
  } else {
    saveLocal()
  }
}

export const displayName = r =>
  r.name || [r.data.title, r.data.fullName].filter(Boolean).join(' – ') || 'Untitled resume'

export const skillList = data => data.skills.map(s => s.name.trim()).filter(Boolean)

export function strengthChecks(d) {
  return [
    { label: 'Full name', done: !!d.fullName.trim() },
    { label: 'Job title', done: !!d.title.trim() },
    { label: 'Contact info', done: !!(d.email.trim() && d.phone.trim()) },
    { label: 'Summary', done: d.summary.trim().length >= 30 },
    { label: 'Experience', done: d.experience.some(e => e.company && e.role) },
    { label: 'Education', done: d.education.some(e => e.school && e.degree) },
    { label: 'At least 3 skills', done: skillList(d).length >= 3 },
  ]
}

export function strength(d) {
  const c = strengthChecks(d)
  return Math.round(c.filter(x => x.done).length / c.length * 100)
}

export function timeAgo(ts) {
  const s = Math.round((Date.now() - ts) / 1000)
  if (s < 60) return 'just now'
  const m = Math.round(s / 60); if (m < 60) return `${m} min ago`
  const h = Math.round(m / 60); if (h < 24) return `${h} h ago`
  const d = Math.round(h / 24); if (d < 30) return `${d} day${d > 1 ? 's' : ''} ago`
  return new Date(ts).toLocaleDateString()
}
