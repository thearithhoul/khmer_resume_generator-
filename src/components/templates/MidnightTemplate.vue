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
      <div class="photo"><img v-if="resume.photo" :src="resume.photo" alt="" /><span v-else>{{ initials(resume.fullName) || 'CV' }}</span></div>
      <div>
        <h1>{{ resume.fullName }}</h1>
        <p class="role">{{ resume.title }}</p>
      </div>
      <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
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
  background: #131a24;
  color: #cfd6df;
  font-family: 'Open Sans', 'Noto Sans Khmer', sans-serif;
  font-size: 12px;
  line-height: 1.5;
  padding: 40px 42px 34px;
}
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 6px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
header { display: flex; align-items: center; gap: 22px; padding-bottom: 26px; margin-bottom: 26px; border-bottom: 1px solid #3b4757; }
header > div:nth-child(2) { flex: 1; }
.photo { width: 100px; height: 100px; border-radius: 50%; background: #e2b35c; color: #131a24; font: 700 32px 'Montserrat', sans-serif; }
h1 { margin: 0; font-family: 'Montserrat', 'Noto Sans Khmer', sans-serif; font-size: 32px; font-weight: 600; line-height: 1.25; color: #fff; }
.role { margin-top: 3px; font-size: 14.5px; color: #e2b35c; }
.contact { flex-shrink: 0; font-size: 11.5px; }
.contact li + li { margin-top: 3px; }
.contact :deep(svg) { color: #e2b35c; }
.cols { display: grid; grid-template-columns: 1fr 206px; gap: 36px; }
.tpl :deep(.rs) { margin-bottom: 22px; }
.tpl :deep(h3) { font-family: 'Montserrat', 'Noto Sans Khmer', sans-serif; font-size: 15px; font-weight: 600; color: #e2b35c; }
.tpl :deep(b) { color: #fff; }
.tpl :deep(.rs-chips li) { margin: 0; padding: 3px 9px; border-radius: 4px; background: #2a3544; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; } }
</style>
