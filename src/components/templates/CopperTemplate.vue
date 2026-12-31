<script setup>
// Layout adapted from the "Ditto" template in Reactive Resume (MIT), github.com/reactive-resume/reactive-resume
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
    </header>
    <div class="cols">
      <aside><ResumeSections :resume="resume" :show="['skills', 'education', 'languages', 'references', 'interests']" /></aside>
      <main>
        <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
        <ResumeSections :resume="resume" :show="['summary', 'experience', 'projects', 'awards']" />
      </main>
    </div>
  </div>
</template>

<style scoped>
.tpl {
  min-height: 297mm;
  background: #fff;
  color: #22252a;
  font-family: 'Lato', 'Noto Sans Khmer', sans-serif;
  font-size: 12.5px;
  line-height: 1.5;
}
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 6px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
header, .cols { display: grid; grid-template-columns: 210px 1fr; gap: 34px; padding: 0 40px; }
header { align-items: center; height: 124px; background: #9c5a33; color: #fff; }
.photo { align-self: end; justify-self: center; width: 122px; height: 134px; margin-bottom: -34px; border-radius: 6px; background: #f0dfd4; color: #9c5a33; font: 700 40px 'Merriweather', serif; }
h1 { margin: 0; font-family: 'Merriweather', 'Noto Sans Khmer', serif; font-size: 28px; font-weight: 700; line-height: 1.35; }
.role { font-size: 14.5px; }
.contact { display: flex; flex-wrap: wrap; gap: 2px 16px; }
.contact { margin-bottom: 20px; }
.contact :deep(svg) { color: #9c5a33; }
aside { padding: 62px 0 30px; }
main { padding: 24px 0 30px; }
.tpl :deep(.rs) { margin-bottom: 20px; }
.tpl :deep(h3) { font-family: 'Merriweather', 'Noto Sans Khmer', serif; font-size: 16px; font-weight: 700; color: #9c5a33; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; } }
</style>
