<script setup>
// Layout adapted from the "Azurill" template in Reactive Resume (MIT), github.com/reactive-resume/reactive-resume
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
      <h1>{{ resume.fullName }}</h1>
      <p class="role">{{ resume.title }}</p>
      <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
    </header>
    <div class="cols">
      <aside><ResumeSections :resume="resume" :show="['skills', 'education', 'languages', 'references', 'interests']" /></aside>
      <main><ResumeSections :resume="resume" :show="['summary', 'experience', 'projects', 'awards']" /></main>
    </div>
  </div>
</template>

<style scoped>
.tpl {
  min-height: 297mm;
  background: #fff;
  color: #22252a;
  font-family: 'Inter', 'Noto Sans Khmer', sans-serif;
  font-size: 11.5px;
  line-height: 1.5;
  padding: 40px 42px 34px;
}
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 6px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
header { text-align: center; margin-bottom: 26px; }
.photo { width: 108px; height: 108px; margin: 0 auto 8px; border-radius: 50%; }
h1 { margin: 0; font-size: 28px; font-weight: 600; line-height: 1.35; letter-spacing: -0.02em; }
.role { font-size: 14px; }
.contact { display: flex; flex-wrap: wrap; gap: 2px 16px; }
.contact { justify-content: center; margin-top: 5px; }
.contact :deep(svg) { color: #1f7a5c; }
.cols { display: grid; grid-template-columns: 208px 1fr; gap: 34px; }
.tpl :deep(.rs) { margin-bottom: 20px; }
.tpl :deep(h3) { font-size: 16px; font-weight: 600; color: #1f7a5c; }
main :deep(.rs-body) { margin-left: 5px; padding-left: 20px; border-left: 1.5px solid #1f7a5c; }
main :deep(.rs-item), main :deep(.rs-summary p) { position: relative; }
main :deep(.rs-item::before), main :deep(.rs-summary p::before) { content: ''; position: absolute; left: -26.5px; top: 4px; width: 11px; height: 11px; border: 1.5px solid #1f7a5c; border-radius: 50%; background: #fff; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; } }
</style>
