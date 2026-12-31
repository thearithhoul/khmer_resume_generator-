<script setup>
import Icon from '../Icon.vue'
import ResumeSections from './ResumeSections.vue'
import { initials, useSections } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const { contact } = useSections(props)
</script>

<template>
  <div class="tpl">
    <header>
      <div class="who">
        <p class="role">{{ resume.title }}</p>
        <h1>{{ resume.fullName }}</h1>
        <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
      </div>
      <div class="photo"><img v-if="resume.photo" :src="resume.photo" alt="" /><span v-else>{{ initials(resume.fullName) || 'CV' }}</span></div>
    </header>
    <div class="cols">
      <main><ResumeSections :resume="resume" :show="['summary', 'experience', 'projects', 'awards']" /></main>
      <aside><ResumeSections :resume="resume" :show="['skills', 'education', 'languages', 'references', 'interests']" chips /></aside>
    </div>
  </div>
</template>

<style scoped>
.tpl {
  min-height: 297mm;
  background: #eef0f6;
  color: #22252a;
  font-family: 'Inter', 'Noto Sans Khmer', sans-serif;
  font-size: 11.5px;
  line-height: 1.5;
}
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 7px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
header { display: grid; grid-template-columns: 1fr 214px; gap: 32px; min-height: 236px; padding: 0 40px; background: #2c3553; color: #fff; }
.who { align-self: center; padding: 26px 0; }
h1 { margin: 2px 0 14px; font-size: 44px; font-weight: 700; line-height: 1.12; letter-spacing: -0.03em; }
.role { font-size: 15px; color: #c3cbe6; }
.contact { display: grid; grid-template-columns: auto auto; justify-content: start; gap: 4px 22px; font-size: 11.5px; }
.photo { align-self: end; height: 250px; margin: 40px 0 -54px; background: #c3cbe6; color: #2c3553; font-size: 66px; font-weight: 700; }
.cols { display: grid; grid-template-columns: 1fr 214px; gap: 32px; padding: 26px 40px 34px; }
aside { padding-top: 52px; }
.tpl :deep(.rs) { margin-bottom: 20px; }
.tpl :deep(h3) { font-size: 16px; font-weight: 700; color: #2c3553; }
main :deep(.rs-item) { padding: 11px 14px; border-radius: 6px; background: #fff; }
main :deep(.rs-item + .rs-item) { margin-top: 8px; }
.tpl :deep(.rs-chips li) { margin: 0; padding: 3px 9px; border-radius: 4px; background: #2c3553; color: #fff; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; } }
</style>
