<script setup>
// Layout adapted from the "Leafish" template in Reactive Resume (MIT), github.com/reactive-resume/reactive-resume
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
      <div class="intro">
        <div class="photo">
          <img v-if="resume.photo" :src="resume.photo" alt="" />
          <span v-else>{{ initials(resume.fullName) || 'CV' }}</span>
        </div>
        <div>
          <h1>{{ resume.fullName }}</h1>
          <p class="role">{{ resume.title }}</p>
          <p v-if="resume.summary" class="summary"><LinkText :text="resume.summary" /></p>
        </div>
      </div>
      <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
    </header>
    <div class="cols">
      <main>
        <ResumeSections :resume="resume" :show="['experience', 'projects', 'awards']" />
      </main>
      <aside>
        <ResumeSections :resume="resume" :show="['skills', 'education', 'languages', 'references', 'interests']" />
      </aside>
    </div>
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
  font-family: 'Lato', 'Noto Sans Khmer', sans-serif;
  font-size: 12.5px;
  line-height: 1.5;
}
header { margin-bottom: 26px; background: #eef1f6; }
.intro { display: flex; align-items: center; gap: 24px; padding: 32px 38px 26px; }
.photo { width: 114px; height: 114px; border-radius: 50%; background: #41598f; color: #fff; font: 600 36px 'Inter', sans-serif; }
h1 { margin: 0; font-family: 'Inter', 'Noto Sans Khmer', sans-serif; font-size: 27px; font-weight: 600; line-height: 1.35; }
.role { font-size: 14px; color: #41598f; }
.summary { margin-top: 8px; }
.contact { display: flex; flex-wrap: wrap; gap: 3px 22px; padding: 14px 38px; background: #dbe1ec; }
.contact :deep(svg) { color: #41598f; }
.cols { display: grid; grid-template-columns: 1fr 220px; gap: 36px; padding: 0 38px 30px; }
.tpl :deep(.rs) { margin-bottom: 20px; }
.tpl :deep(h3) { padding-bottom: 2px; border-bottom: 1px solid #41598f; font-family: 'Inter', 'Noto Sans Khmer', sans-serif; font-size: 15px; font-weight: 600; color: #41598f; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; } }
</style>
