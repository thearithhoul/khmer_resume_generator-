<script setup>
// Layout adapted from the "Porygon" template in Reactive Resume (MIT), github.com/reactive-resume/reactive-resume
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
      <div class="who">
        <div class="name">
          <h1>{{ resume.fullName }}</h1>
          <p class="role">{{ resume.title }}</p>
        </div>
        <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
      </div>
      <div v-if="resume.photo" class="photo"><img :src="resume.photo" alt="" /></div>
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
  font-family: 'Lato', 'Noto Sans Khmer', sans-serif;
  font-size: 11.5px;
  line-height: 1.45;
  padding: 53px 42px;
}
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 6px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
header { display: flex; margin-bottom: 14px; border: 1px solid #875650; }
.who { flex: 1; }
.name { padding: 8px 14px 8px; }
h1 { margin: 0; font-family: 'Playfair Display', 'Noto Sans Khmer', serif; font-size: 28px; font-weight: 600; line-height: 1.3; }
.role { font-size: 13px; color: #875650; }
.contact { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; padding-top: 1px; background: #dccac8; }
.contact li { padding: 4px 14px; background: #fff; }
.contact :deep(svg) { color: #875650; }
.photo { width: 128px; border-left: 1px solid #dccac8; position: relative; }
.photo img { position: absolute; inset: 0; }
.boxes { display: grid; grid-template-columns: 1fr 1fr; gap: 9px 14px; }
.tpl :deep(.rs) { border: 1px solid #dccac8; }
.tpl :deep(h3) { margin: 0; padding: 3px 14px; background: #875650; color: #fff; font-family: 'Playfair Display', 'Noto Sans Khmer', serif; font-size: 13px; font-weight: 600; }
.tpl :deep(.rs-body) { padding: 5px 14px 6px; }
.tpl :deep(.rs) { grid-column: span 2; }
.tpl :deep(.rs-skills), .tpl :deep(.rs-interests), .tpl :deep(.rs-languages), .tpl :deep(.rs-references) { grid-column: span 1; }
.tpl :deep(.rs-languages .rs-item) { display: flex; justify-content: space-between; margin: 0; }

@media print { .tpl { page: resume-text; min-height: auto; padding-top: 0; padding-bottom: 0; } }
</style>
