<script setup>
// Layout adapted from the "Ditgar" template in Reactive Resume (MIT), github.com/reactive-resume/reactive-resume
import Icon from '../Icon.vue'
import ResumeSections from './ResumeSections.vue'
import { initials, useSections } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const { contact } = useSections(props)
</script>

<template>
  <div class="tpl">
    <aside>
      <header>
        <div class="photo">
          <img v-if="resume.photo" :src="resume.photo" alt="" />
          <span v-else>{{ initials(resume.fullName) || 'CV' }}</span>
        </div>
        <h1>{{ resume.fullName }}</h1>
        <p class="role">{{ resume.title }}</p>
        <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
      </header>
      <ResumeSections :resume="resume" :show="['skills', 'education', 'languages', 'references', 'interests']" />
    </aside>
    <main>
      <ResumeSections :resume="resume" :show="['summary', 'experience', 'projects', 'awards']" />
    </main>
  </div>
</template>

<style scoped>
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 6px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.tpl {
  min-height: 297mm;
  background: #fff;
  color: #1f2328;
  font-family: 'Open Sans', 'Noto Sans Khmer', sans-serif;
  font-size: 12px;
  line-height: 1.5;
  display: grid;
  grid-template-columns: 34% 1fr;
}
aside { background: #e2dcec; }
header { padding: 30px 28px 24px; margin-bottom: 22px; background: #6d5396; color: #fff; }
.photo { width: 112px; height: 112px; margin-bottom: 10px; border-radius: 50%; background: #e2dcec; color: #6d5396; font: 600 36px 'Montserrat', sans-serif; }
h1 { margin: 0; font-family: 'Montserrat', 'Noto Sans Khmer', sans-serif; font-size: 26px; font-weight: 600; line-height: 1.3; }
.role { margin: 3px 0 8px; font-size: 13px; }
.contact { font-size: 11.5px; }
.contact li + li { margin-top: 3px; }
.tpl :deep(.rs) { margin: 0 36px 20px; }
.tpl aside :deep(.rs) { margin: 0 28px 20px; }
.tpl :deep(.rs-summary) { margin: 0 0 22px; padding: 30px 36px 24px; background: #e2dcec; }
.tpl :deep(h3) { padding-bottom: 2px; border-bottom: 1px solid #6d5396; font-family: 'Montserrat', 'Noto Sans Khmer', sans-serif; font-size: 15px; font-weight: 500; color: #6d5396; }
main :deep(.rs-item) { position: relative; }
main :deep(.rs-item::before) { content: ''; position: absolute; left: -10px; top: 1px; width: 2px; height: 34px; background: #6d5396; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; } }
</style>
