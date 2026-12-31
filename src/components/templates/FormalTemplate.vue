<script setup>
// Layout adapted from the "Persian" template in Reactive Resume (MIT), github.com/reactive-resume/reactive-resume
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
        <h1>{{ resume.fullName }}</h1>
        <p class="role">{{ resume.title }}</p>
        <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
      </div>
      <div v-if="resume.photo" class="photo"><img :src="resume.photo" alt="" /></div>
    </header>
    <ResumeSections :resume="resume" :show="['summary', 'experience', 'projects', 'education', 'awards', 'skills', 'languages', 'references', 'interests']" />
  </div>
</template>

<style scoped>
.tpl {
  min-height: 297mm;
  background: #fff;
  color: #111;
  font-family: 'Open Sans', 'Noto Sans Khmer', sans-serif;
  font-size: 11.5px;
  line-height: 1.5;
  padding: 53px 42px;
}
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 6px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
header { display: flex; align-items: center; gap: 20px; padding-bottom: 12px; margin-bottom: 12px; border-bottom: 2px solid #111; }
header > div:first-child { flex: 1; text-align: center; }
.photo { width: 94px; height: 94px; border-radius: 50%; }
h1 { margin: 0; font-family: 'Montserrat', 'Noto Sans Khmer', sans-serif; font-size: 29px; font-weight: 600; line-height: 1.35; text-transform: uppercase; }
.role { font-size: 13.5px; }
.contact { display: flex; flex-wrap: wrap; gap: 2px 16px; }
.contact { justify-content: center; margin-top: 4px; }
.tpl :deep(.rs) { margin-bottom: 10px; }
.tpl :deep(h3) { margin-bottom: 4px; border-bottom: 1px solid #777; font-family: 'Montserrat', 'Noto Sans Khmer', sans-serif; font-size: 12.5px; font-weight: 600; text-transform: uppercase; }
.tpl :deep(.rs-languages .rs-body), .tpl :deep(.rs-references .rs-body) { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px 16px; }
.tpl :deep(.rs-languages .rs-item), .tpl :deep(.rs-references .rs-item) { margin: 0; }

@media print { .tpl { page: resume-text; min-height: auto; padding-top: 0; padding-bottom: 0; } }
</style>
