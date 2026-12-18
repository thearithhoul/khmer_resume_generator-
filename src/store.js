import { reactive, watch } from 'vue'

// All resumes the user has built, persisted in localStorage.
const KEY = 'resumes'
const LEGACY_KEY = 'resume-data' // single-resume format used before history existed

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
  references: [{ name: 'Chan Sophea', position: 'CTO', company: 'Angkor Tech', phone: '+855 98 765 432', email: 'sophea@angkortech.com' }],
  hobbies: 'Reading, Football, Traveling',
})

export const blank = () => ({
  fullName: '', title: '', photo: '', email: '', phone: '', address: '', website: '', summary: '',
  experience: [{ company: '', role: '', start: '', end: '', details: '' }],
  education: [{ school: '', degree: '', start: '', end: '', details: '' }],
  skills: [], languages: [], awards: [], references: [], hobbies: '',
})

// Templates from earlier versions map to their closest new design.
const LEGACY_TEMPLATES = { Modern: 'Corporate', Classic: 'Executive', Creative: 'Professional' }

// Fill in fields added in newer versions so old saved resumes keep working.
function normalize(d) {
  const b = blank()
  for (const k in b) if (d[k] == null) d[k] = b[k]
  if (typeof d.skills === 'string') d.skills = d.skills.split(',').map(s => s.trim()).filter(Boolean).map(name => ({ name, rating: 4 }))
  return d
}

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
const clone = v => JSON.parse(JSON.stringify(v))

function make(data, template = 'Elegant', name = '') {
  const now = Date.now()
  return { id: uid(), name, template: LEGACY_TEMPLATES[template] || template, createdAt: now, updatedAt: now, data: normalize(data) }
}

function load() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY))
    if (Array.isArray(list)) return list.map(r => ({ ...r, template: LEGACY_TEMPLATES[r.template] || r.template, data: normalize(r.data) }))
  } catch {}
  // Migrate the old single resume so nothing the user wrote is lost.
  try {
    const old = JSON.parse(localStorage.getItem(LEGACY_KEY))
    if (old) return [make(old, localStorage.getItem('resume-template') || 'Elegant')]
  } catch {}
  return []
}

export const resumes = reactive(load())
watch(resumes, v => localStorage.setItem(KEY, JSON.stringify(v)), { deep: true })

export const getResume = id => resumes.find(r => r.id === id)

export function createResume(template = 'Elegant', data = blank()) {
  const r = make(data, template)
  resumes.unshift(r)
  return r.id
}

export function duplicateResume(id) {
  const src = getResume(id)
  if (!src) return
  const r = make(clone(src.data), src.template, src.name ? `${src.name} (copy)` : '')
  resumes.unshift(r)
  return r.id
}

export function removeResume(id) {
  const i = resumes.findIndex(r => r.id === id)
  if (i !== -1) resumes.splice(i, 1)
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
