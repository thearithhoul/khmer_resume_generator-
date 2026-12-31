<script setup>
// Layout adapted from the "Lapras" template in Reactive Resume (MIT), github.com/reactive-resume/reactive-resume
import Icon from '../Icon.vue'
import ResumeSections from './ResumeSections.vue'
import { useSections } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const { contact } = useSections(props)
</script>

<template>
  <div class="tpl">
    <header>
      <div v-if="resume.photo" class="photo"><img :src="resume.photo" alt="" /></div>
      <div>
        <h1>{{ resume.fullName }}</h1>
        <p class="role">{{ resume.title }}</p>
        <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
      </div>
    </header>
    <div class="boxes">
      <ResumeSections :resume="resume" :show="['summary', 'experience', 'projects', 'education', 'awards', 'skills', 'languages', 'references', 'interests']" />
    </div>
  </div>
</template>

<style scoped>
.tpl {
  min-height: 297mm;
  background: #fff;
  color: #22252a;
  font-family: 'IBM Plex Sans', 'Noto Sans Khmer', sans-serif;
  font-size: 11.5px;
  line-height: 1.5;
  padding: 53px 42px;
}
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 6px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
header { display: flex; align-items: center; gap: 16px; padding: 12px 16px; margin-bottom: 18px; border: 1px solid #b9bfc7; border-radius: 7px; }
.photo { width: 88px; height: 88px; border-radius: 5px; }
h1 { margin: 0; font-family: 'Merriweather', 'Noto Sans Khmer', serif; font-size: 25px; font-weight: 700; line-height: 1.35; }
.role { font-size: 13.5px; }
.contact { display: flex; flex-wrap: wrap; gap: 2px 16px; }
.contact { margin-top: 3px; }
.contact :deep(svg) { color: #1c6b84; }
.boxes { display: grid; grid-template-columns: 1fr 1fr; gap: 18px 16px; }
.tpl :deep(.rs) { position: relative; padding: 14px 16px 11px; border: 1px solid #b9bfc7; border-radius: 7px; }
.tpl :deep(h3) { position: absolute; top: -11px; left: 10px; margin: 0; padding: 0 8px; background: #fff; font-family: 'Merriweather', 'Noto Sans Khmer', serif; font-size: 13.5px; font-weight: 700; }
.tpl :deep(.rs) { grid-column: span 2; }
.tpl :deep(.rs-skills), .tpl :deep(.rs-interests), .tpl :deep(.rs-languages), .tpl :deep(.rs-references) { grid-column: span 1; }
.tpl :deep(.rs-languages .rs-item) { display: flex; justify-content: space-between; margin: 0; }

@media print { .tpl { page: resume-text; min-height: auto; padding-top: 0; padding-bottom: 0; } }
</style>
