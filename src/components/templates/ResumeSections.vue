<script setup>
import { computed } from 'vue'
import { lines, range, join, useSections } from './shared'
import LinkText from './LinkText.vue'
import Icon from '../Icon.vue'

// Renders the listed sections in order. Templates only decide placement and styling.
const props = defineProps({ resume: Object, show: Array, titles: Object, khmer: Boolean, chips: Boolean, bullets: Boolean, icons: Boolean, oneLine: Boolean })
const { experience, education, projects, awards, skills, langs, refs, hobbies } = useSections(props)

const TITLES = { summary: 'Summary', experience: 'Experience', education: 'Education', projects: 'Projects', awards: 'Awards', skills: 'Skills', languages: 'Languages', references: 'References', interests: 'Interests' }
const KHMER = { summary: 'អំពីខ្ញុំ', experience: 'បទពិសោធន៍ការងារ', education: 'ការអប់រំ', projects: 'គម្រោង', awards: 'ពានរង្វាន់', skills: 'ជំនាញ', languages: 'ភាសា', references: 'អ្នកធានា', interests: 'ចំណូលចិត្ត' }
const ICONS = { summary: 'user', experience: 'work', education: 'school', projects: 'code', awards: 'award', skills: 'puzzle', languages: 'translate', references: 'people', interests: 'heart' }

const entries = {
  // oneLine: "Role, Company" as a single title
  experience: () => experience.value.map(e => ({ title: props.oneLine ? join([e.role, e.company], ', ') : e.role || e.company, sub: e.role && !props.oneLine ? e.company : '', when: range(e), details: e.details })),
  education: () => education.value.map(e => ({ title: e.degree || e.school, sub: e.degree ? e.school : '', when: range(e), details: e.details, plain: true })),
  projects: () => projects.value.map(p => ({ title: p.name, sub: [{ text: p.tech }, { text: p.link, as: 'url' }].filter(x => x.text), when: p.status, details: p.details })),
  awards: () => awards.value.map(a => ({ title: a.title, when: a.year, details: a.details, plain: true })),
  languages: () => langs.value.map(l => ({ title: l.name, sub: l.level })),
  references: () => refs.value.map(r => ({ title: r.name, sub: join([r.position, r.company], ', '), list: [{ text: r.phone, as: 'phone' }, { text: r.email }].filter(c => c.text), plain: true })),
}
const text = {
  summary: () => props.resume.summary,
  skills: () => skills.value.map(s => s.name).join(', '),
  interests: () => hobbies.value.join(', '),
}
// Short lists that can be shown as bullet points
const BULLETS = {
  skills: () => skills.value.map(s => s.name),
  languages: () => langs.value.map(l => join([l.name, l.level], ' – ')),
  interests: () => hobbies.value,
}
const sections = computed(() => props.show
  .map(key => ({ key, items: entries[key]?.() || [], text: text[key]?.() || '' }))
  .filter(s => s.items.length || s.text.trim()))
</script>

<template>
  <section v-for="s in sections" :key="s.key" :class="['rs', `rs-${s.key}`]">
    <h3><Icon v-if="icons" :name="ICONS[s.key]" size="20" /><span v-if="khmer" class="km" lang="km">{{ KHMER[s.key] }}</span><span>{{ titles?.[s.key] || TITLES[s.key] }}</span></h3>
    <div class="rs-body">
      <ul v-if="chips && s.key === 'skills'" class="rs-chips"><li v-for="(k, i) in skills" :key="i">{{ k.name }}</li></ul>
      <ul v-else-if="bullets && BULLETS[s.key]" class="rs-bullets"><li v-for="(t, i) in BULLETS[s.key]()" :key="i">{{ t }}</li></ul>
      <p v-else-if="s.text"><LinkText :text="s.text" /></p>
      <div v-for="(e, i) in bullets && BULLETS[s.key] ? [] : s.items" :key="i" class="rs-item">
        <div class="rs-top"><b>{{ e.title }}</b><span v-if="e.when" class="rs-when">{{ e.when }}</span></div>
        <div v-if="e.sub?.length" class="rs-sub"><LinkText :text="e.sub" /></div>
        <template v-if="e.plain"><div v-for="(l, j) in e.list || lines(e.details)" :key="j" class="rs-line"><LinkText :text="l.text || l" :as="l.as" /></div></template>
        <ul v-else-if="lines(e.details).length"><li v-for="(l, j) in lines(e.details)" :key="j"><LinkText :text="l" /></li></ul>
      </div>
    </div>
  </section>
</template>

<style>
.rs p { margin: 0; }
.rs h3 { margin: 0 0 6px; break-after: avoid; }
.rs-item { break-inside: avoid; overflow-wrap: anywhere; }
.rs-item + .rs-item { margin-top: 10px; }
.rs-top { display: flex; justify-content: space-between; align-items: baseline; gap: 14px; }
.rs-when { flex-shrink: 0; white-space: nowrap; }
.rs ul { margin: 3px 0 0; padding-left: 16px; }
.rs li { margin-bottom: 3px; }
.rs .rs-chips { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
/* Narrow columns: put the date under the title */
aside .rs-top { flex-direction: column; gap: 0; }
</style>
