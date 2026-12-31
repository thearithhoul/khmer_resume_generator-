<script setup>
import { reactive, ref } from 'vue'
import { sample } from '../store'
import { toAttachment, IMAGE_TYPES, MAX_ATTACHMENTS, MAX_UPLOAD_MB } from '../image'
import Icon from './Icon.vue'
import Collapse from './Collapse.vue'

const props = defineProps({ resume: Object })

// Collapsible sections keep the editor clean and easy to navigate.
const open = reactive({
  personal: true,
  experience: true,
  projects: false,
  education: false,
  skills: false,
  languages: false,
  awards: false,
  references: false,
  hobbies: false,
  attachments: false,
})
const toggle = key => { open[key] = !open[key] }

const add = (key, item) => props.resume[key].push(item)
const del = (key, i) => props.resume[key].splice(i, 1)
const fillSample = () => { if (confirm("Replace this resume's content with sample data?")) Object.assign(props.resume, sample()) }

// Downscale uploaded photo so it stays small in localStorage.
function onPhoto(e) {
  const file = e.target.files?.[0]
  if (!file) return
  const img = new Image()
  img.onload = () => {
    const max = 400, s = Math.min(1, max / Math.max(img.width, img.height))
    const c = document.createElement('canvas')
    c.width = Math.round(img.width * s); c.height = Math.round(img.height * s)
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
    props.resume.photo = c.toDataURL('image/jpeg', 0.85)
    URL.revokeObjectURL(img.src)
  }
  img.src = URL.createObjectURL(file)
  e.target.value = ''
}

// Degrees, certificates, etc. Each image becomes its own page after the resume.
const attachErrors = ref([])
const attaching = ref(false)
async function onAttach(e) {
  const files = [...e.target.files]
  e.target.value = ''
  attachErrors.value = []
  attaching.value = true
  for (const file of files) {
    if (props.resume.attachments.length >= MAX_ATTACHMENTS) {
      attachErrors.value.push(`You can attach up to ${MAX_ATTACHMENTS} images.`)
      break
    }
    try {
      const src = await toAttachment(file)
      props.resume.attachments.push({ name: file.name, src })
    } catch (err) {
      attachErrors.value.push(err.message)
    }
  }
  attaching.value = false
}
function removeAttachment(i) {
  attachErrors.value = []
  del('attachments', i)
}
</script>

<template>
  <form class="form" @submit.prevent>
    <!-- Personal Info -->
    <div class="sec">
      <button type="button" class="sec-head" @click="toggle('personal')">
        <span class="sec-title"><Icon name="user" size="15" /> Personal Info</span>
        <Icon name="chevron" size="16" class="chev" :class="{ open: open.personal }" />
      </button>
      <Collapse><div v-show="open.personal" class="sec-body">
        <div class="photo-row">
          <div class="avatar" :style="resume.photo ? { backgroundImage: `url(${resume.photo})` } : null">
            <Icon v-if="!resume.photo" name="camera" size="22" />
          </div>
          <div class="photo-actions">
            <label class="upload">Upload photo<input type="file" accept="image/*" @change="onPhoto" hidden /></label>
            <button v-if="resume.photo" type="button" class="link" @click="resume.photo = ''">Remove</button>
          </div>
        </div>
        <label>Full name <input v-model="resume.fullName" placeholder="e.g. Sok Dara" /></label>
        <label>Job title <input v-model="resume.title" placeholder="e.g. Frontend Developer" /></label>
        <div class="row">
          <label>Email <input v-model="resume.email" type="email" /></label>
          <label>Phone <input v-model="resume.phone" /></label>
        </div>
        <div class="row">
          <label>Address <input v-model="resume.address" /></label>
          <label>Website <input v-model="resume.website" placeholder="e.g. sokdara.dev" /></label>
        </div>
        <label>About me <textarea v-model="resume.summary" rows="3" /></label>
      </div></Collapse>
    </div>

    <!-- Experience -->
    <div class="sec">
      <button type="button" class="sec-head" @click="toggle('experience')">
        <span class="sec-title"><Icon name="work" size="15" /> Experience <em :key="resume.experience.length" class="pop">{{ resume.experience.length }}</em></span>
        <Icon name="chevron" size="16" class="chev" :class="{ open: open.experience }" />
      </button>
      <Collapse><div v-show="open.experience" class="sec-body">
        <div v-for="(e, i) in resume.experience" :key="i" class="item-card">
          <div class="row">
            <label>Position <input v-model="e.role" /></label>
            <label>Company <input v-model="e.company" /></label>
          </div>
          <div class="row">
            <label>Start <input v-model="e.start" /></label>
            <label>End <input v-model="e.end" /></label>
          </div>
          <label>Details <small>(one point per line)</small><textarea v-model="e.details" rows="3" /></label>
          <button type="button" class="link" @click="del('experience', i)">Remove entry</button>
        </div>
        <button type="button" class="add-btn" @click="add('experience', { company: '', role: '', start: '', end: '', details: '' })">
          <Icon name="plus" size="14" /> Add experience
        </button>
      </div></Collapse>
    </div>

    <!-- Personal Projects -->
    <div class="sec">
      <button type="button" class="sec-head" @click="toggle('projects')">
        <span class="sec-title"><Icon name="code" size="15" /> Personal Projects <em :key="resume.projects.length" class="pop">{{ resume.projects.length }}</em></span>
        <Icon name="chevron" size="16" class="chev" :class="{ open: open.projects }" />
      </button>
      <Collapse><div v-show="open.projects" class="sec-body">
        <div v-for="(p, i) in resume.projects" :key="i" class="item-card">
          <div class="row">
            <label>Project name <input v-model="p.name" placeholder="e.g. Khmer Resume Studio" /></label>
            <label>Status / Year <input v-model="p.status" placeholder="e.g. In Progress" /></label>
          </div>
          <div class="row">
            <label>Tech / Role <input v-model="p.tech" placeholder="e.g. Vue 3, Node.js" /></label>
            <label>Link <input v-model="p.link" placeholder="github.com/..." /></label>
          </div>
          <label>Details <small>(one point per line)</small><textarea v-model="p.details" rows="3" /></label>
          <button type="button" class="link" @click="del('projects', i)">Remove entry</button>
        </div>
        <button type="button" class="add-btn" @click="add('projects', { name: '', tech: '', status: 'In Progress', link: '', details: '' })">
          <Icon name="plus" size="14" /> Add project
        </button>
      </div></Collapse>
    </div>

    <!-- Education -->
    <div class="sec">
      <button type="button" class="sec-head" @click="toggle('education')">
        <span class="sec-title"><Icon name="school" size="15" /> Education <em :key="resume.education.length" class="pop">{{ resume.education.length }}</em></span>
        <Icon name="chevron" size="16" class="chev" :class="{ open: open.education }" />
      </button>
      <Collapse><div v-show="open.education" class="sec-body">
        <div v-for="(e, i) in resume.education" :key="i" class="item-card">
          <label>Degree <input v-model="e.degree" /></label>
          <label>School <input v-model="e.school" /></label>
          <div class="row">
            <label>Start <input v-model="e.start" /></label>
            <label>End <input v-model="e.end" /></label>
          </div>
          <label>Details <input v-model="e.details" placeholder="e.g. GPA 3.6" /></label>
          <button type="button" class="link" @click="del('education', i)">Remove entry</button>
        </div>
        <button type="button" class="add-btn" @click="add('education', { school: '', degree: '', start: '', end: '', details: '' })">
          <Icon name="plus" size="14" /> Add education
        </button>
      </div></Collapse>
    </div>

    <!-- Skills -->
    <div class="sec">
      <button type="button" class="sec-head" @click="toggle('skills')">
        <span class="sec-title"><Icon name="star" size="15" /> Skills <em :key="resume.skills.length" class="pop">{{ resume.skills.length }}</em></span>
        <Icon name="chevron" size="16" class="chev" :class="{ open: open.skills }" />
      </button>
      <Collapse><div v-show="open.skills" class="sec-body">
        <div v-for="(s, i) in resume.skills" :key="i" class="row inline">
          <input v-model="s.name" placeholder="Skill" />
          <select v-model.number="s.rating" title="Level"><option v-for="n in 5" :key="n" :value="n">{{ '★'.repeat(n) }}</option></select>
          <button type="button" class="x" @click="del('skills', i)" aria-label="Remove">✕</button>
        </div>
        <button type="button" class="add-btn" @click="add('skills', { name: '', rating: 4 })">
          <Icon name="plus" size="14" /> Add skill
        </button>
      </div></Collapse>
    </div>

    <!-- Languages -->
    <div class="sec">
      <button type="button" class="sec-head" @click="toggle('languages')">
        <span class="sec-title"><Icon name="translate" size="15" /> Languages <em :key="resume.languages.length" class="pop">{{ resume.languages.length }}</em></span>
        <Icon name="chevron" size="16" class="chev" :class="{ open: open.languages }" />
      </button>
      <Collapse><div v-show="open.languages" class="sec-body">
        <div v-for="(l, i) in resume.languages" :key="i" class="row inline">
          <input v-model="l.name" placeholder="Language" />
          <input v-model="l.level" placeholder="Native, Fluent…" />
          <select v-model.number="l.rating" title="Level"><option v-for="n in 5" :key="n" :value="n">{{ '★'.repeat(n) }}</option></select>
          <button type="button" class="x" @click="del('languages', i)" aria-label="Remove">✕</button>
        </div>
        <button type="button" class="add-btn" @click="add('languages', { name: '', level: '', rating: 3 })">
          <Icon name="plus" size="14" /> Add language
        </button>
      </div></Collapse>
    </div>

    <!-- Awards -->
    <div class="sec">
      <button type="button" class="sec-head" @click="toggle('awards')">
        <span class="sec-title"><Icon name="award" size="15" /> Awards <em :key="resume.awards.length" class="pop">{{ resume.awards.length }}</em></span>
        <Icon name="chevron" size="16" class="chev" :class="{ open: open.awards }" />
      </button>
      <Collapse><div v-show="open.awards" class="sec-body">
        <div v-for="(a, i) in resume.awards" :key="i" class="item-card">
          <div class="row">
            <label style="flex: 0 0 82px">Year <input v-model="a.year" /></label>
            <label>Title <input v-model="a.title" /></label>
          </div>
          <label>Details <input v-model="a.details" /></label>
          <button type="button" class="link" @click="del('awards', i)">Remove entry</button>
        </div>
        <button type="button" class="add-btn" @click="add('awards', { year: '', title: '', details: '' })">
          <Icon name="plus" size="14" /> Add award
        </button>
      </div></Collapse>
    </div>

    <!-- References -->
    <div class="sec">
      <button type="button" class="sec-head" @click="toggle('references')">
        <span class="sec-title"><Icon name="people" size="15" /> References <em :key="resume.references.length" class="pop">{{ resume.references.length }}</em></span>
        <Icon name="chevron" size="16" class="chev" :class="{ open: open.references }" />
      </button>
      <Collapse><div v-show="open.references" class="sec-body">
        <div v-for="(ref, i) in resume.references" :key="i" class="item-card">
          <label>Name <input v-model="ref.name" /></label>
          <div class="row">
            <label>Position <input v-model="ref.position" /></label>
            <label>Company <input v-model="ref.company" /></label>
          </div>
          <div class="row">
            <label>Phone <input v-model="ref.phone" /></label>
            <label>Email <input v-model="ref.email" /></label>
          </div>
          <button type="button" class="link" @click="del('references', i)">Remove entry</button>
        </div>
        <button type="button" class="add-btn" @click="add('references', { name: '', position: '', company: '', phone: '', email: '' })">
          <Icon name="plus" size="14" /> Add reference
        </button>
      </div></Collapse>
    </div>

    <!-- Hobbies -->
    <div class="sec">
      <button type="button" class="sec-head" @click="toggle('hobbies')">
        <span class="sec-title"><Icon name="heart" size="15" /> Hobbies</span>
        <Icon name="chevron" size="16" class="chev" :class="{ open: open.hobbies }" />
      </button>
      <Collapse><div v-show="open.hobbies" class="sec-body">
        <label>Comma separated <input v-model="resume.hobbies" placeholder="Reading, Football, Travel" /></label>
      </div></Collapse>
    </div>

    <!-- Attachments -->
    <div class="sec">
      <button type="button" class="sec-head" @click="toggle('attachments')">
        <span class="sec-title"><Icon name="clip" size="15" /> Attachments <em :key="resume.attachments.length" class="pop">{{ resume.attachments.length }}</em></span>
        <Icon name="chevron" size="16" class="chev" :class="{ open: open.attachments }" />
      </button>
      <Collapse><div v-show="open.attachments" class="sec-body">
        <p class="hint">Degrees, certificates, etc. Each image gets its own page after your resume. JPG, PNG or WebP, up to {{ MAX_UPLOAD_MB }} MB each, {{ MAX_ATTACHMENTS }} images at most.</p>
        <div v-for="(a, i) in resume.attachments" :key="i" class="row inline">
          <img :src="a.src" alt="" class="attach-thumb" />
          <span class="attach-name" :title="a.name">{{ a.name }}</span>
          <button type="button" class="x" @click="removeAttachment(i)" :aria-label="`Remove ${a.name}`">✕</button>
        </div>
        <p v-for="msg in attachErrors" :key="msg" class="attach-error" role="alert">{{ msg }}</p>
        <button v-if="resume.attachments.length < MAX_ATTACHMENTS" type="button" class="add-btn" :disabled="attaching" @click="$refs.attachInput.click()">
          <Icon name="plus" size="14" /> {{ attaching ? 'Adding…' : 'Add images' }}
        </button>
        <input ref="attachInput" type="file" :accept="IMAGE_TYPES.join(',')" multiple hidden @change="onAttach" />
      </div></Collapse>
    </div>

    <div class="form-foot">
      <button type="button" class="sample-btn" @click="fillSample">Reset to sample data</button>
    </div>
  </form>
</template>

<style scoped>
.form { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; }
.sec {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
}
.sec-head {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  background: transparent;
  border: none;
  border-radius: 0;
  color: var(--text);
  font-size: 13.5px;
  font-weight: 600;
}
.sec-head:hover { background: rgba(255, 255, 255, 0.03); }
.sec-title { display: inline-flex; align-items: center; gap: 9px; }
.sec-title :deep(svg) { color: var(--accent-hover); }
.sec-title em {
  font-style: normal;
  font-size: 11px;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-muted);
  padding: 1px 7px;
  border-radius: 999px;
}
.chev { color: var(--text-dim); transition: transform .3s cubic-bezier(.3, .8, .3, 1); }
.chev.open { transform: rotate(180deg); color: var(--text); }

.sec-body {
  padding: 14px;
  border-top: 1px solid var(--border);
}
.photo-row { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; }
.avatar {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: var(--bg-input) center / cover;
  color: var(--text-dim);
  display: grid;
  place-items: center;
  border: 1px solid var(--border-strong);
  flex-shrink: 0;
}
.photo-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.upload {
  display: inline-block;
  cursor: pointer;
  border: 1px solid var(--border-strong);
  background: var(--bg-hover);
  color: var(--text);
  border-radius: 8px;
  padding: 6px 12px;
  margin: 0;
  font-size: 12.5px;
  font-weight: 500;
}
.upload:hover { border-color: var(--accent); color: #c7d2fe; }

.item-card {
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 12px;
  margin-bottom: 10px;
}
.inline { align-items: center; margin-bottom: 8px; }
.inline input { margin: 0; }
.inline select {
  flex: 0 0 98px;
  margin: 0;
  padding: 7px 24px 7px 8px;
  background-position: right 7px center;
  font-size: 12px;
  color: #fbbf24;
}
.x {
  flex: 0 0 32px;
  padding: 7px 0;
  border-color: var(--border);
  background: transparent;
  color: var(--text-dim);
}
.x:hover { background: var(--danger-soft); color: var(--danger); border-color: transparent; }

.add-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-style: dashed;
  border-color: var(--border-strong);
  background: transparent;
  color: var(--accent-hover);
  font-size: 12.5px;
  padding: 8px;
}
.add-btn:hover { background: var(--accent-soft); border-color: var(--accent); }
.hint { margin: 0 0 12px; font-size: 12px; line-height: 1.5; color: var(--text-muted); }
.attach-thumb { width: 40px; height: 52px; flex-shrink: 0; object-fit: cover; background: #fff; border-radius: 4px; }
.attach-name { flex: 1; min-width: 0; font-size: 12.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.attach-error { margin: 0 0 10px; font-size: 12px; color: var(--danger); overflow-wrap: anywhere; }
small { font-weight: 400; color: var(--text-dim); }

.form-foot { padding: 8px 2px 16px; text-align: center; }
.sample-btn {
  border: none;
  background: transparent;
  color: var(--text-dim);
  font-size: 12px;
}
.sample-btn:hover { background: transparent; color: var(--text-muted); text-decoration: underline; }

/* Entries slide in when added, and one after another when a section opens */
@media (prefers-reduced-motion: no-preference) {
  .item-card, .inline { animation: entry .4s cubic-bezier(.2, .8, .2, 1) backwards; }
  .item-card:nth-child(2), .inline:nth-child(2) { animation-delay: 50ms; }
  .item-card:nth-child(n + 3), .inline:nth-child(n + 3) { animation-delay: 100ms; }
  .add-btn :deep(svg) { transition: transform .3s; }
  .add-btn:hover :deep(svg) { transform: rotate(90deg); }
}
@keyframes entry { from { opacity: 0; transform: translateX(-18px); } }
</style>
