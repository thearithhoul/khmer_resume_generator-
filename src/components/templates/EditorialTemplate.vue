<script setup>
// Layout adapted from the "Smeargle" template in Reactive Resume (MIT), github.com/reactive-resume/reactive-resume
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
      <div>
        <p class="role">{{ resume.title }}</p>
        <h1>{{ resume.fullName }}</h1>
        <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
      </div>
      <div v-if="resume.photo" class="photo"><img :src="resume.photo" alt="" /></div>
    </header>
    <p v-if="resume.summary" class="summary"><LinkText :text="resume.summary" /></p>
    <ResumeSections :resume="resume" :show="['experience', 'projects', 'education', 'awards', 'skills', 'languages', 'references', 'interests']" />
  </div>
</template>

<style scoped>
.tpl {
  min-height: 297mm;
  background: #fff;
  color: #22252a;
  font-family: 'Open Sans', 'Noto Sans Khmer', sans-serif;
  font-size: 11.5px;
  line-height: 1.45;
  padding: 53px 46px;
}
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 6px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
header { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; padding-bottom: 10px; margin-bottom: 18px; border-bottom: 1px solid #1f5c4d; }
.photo { width: 96px; height: 96px; border-radius: 5px; filter: grayscale(1); }
h1 { margin: 0; font-family: 'Merriweather', 'Noto Sans Khmer', serif; font-size: 32px; font-weight: 700; line-height: 1.35; letter-spacing: -0.02em; }
.role { font-size: 13px; font-weight: 700; color: #1f5c4d; }
.contact { display: flex; flex-wrap: wrap; gap: 2px 16px; }
.contact { margin-top: 4px; }
.contact :deep(svg) { color: #1f5c4d; }
.summary { max-width: 600px; margin-bottom: 15px; font-size: 15.5px; line-height: 1.5; }
.tpl :deep(.rs) { margin-bottom: 9px; }
.tpl :deep(h3) { margin-bottom: 3px; font-family: 'Merriweather', 'Noto Sans Khmer', serif; font-size: 14.5px; font-weight: 700; }
.tpl :deep(.rs-languages .rs-body), .tpl :deep(.rs-references .rs-body) { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px 16px; }
.tpl :deep(.rs-languages .rs-item), .tpl :deep(.rs-references .rs-item) { margin: 0; }

@media print { .tpl { page: resume-text; min-height: auto; padding-top: 0; padding-bottom: 0; } }
</style>
