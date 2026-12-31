<script setup>
// Layout adapted from the "Glalie" template in Reactive Resume (MIT), github.com/reactive-resume/reactive-resume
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
aside { padding: 34px 30px; background: #bccfc1; }
main { padding: 34px 38px; }
header { text-align: center; margin-bottom: 20px; }
.photo { width: 116px; height: 116px; margin: 0 auto 10px; border-radius: 50%; background: #2f6347; color: #fff; font: 700 36px 'Merriweather', serif; }
h1 { margin: 0; font-family: 'Merriweather', 'Noto Sans Khmer', serif; font-size: 25px; font-weight: 400; line-height: 1.35; }
.role { font-size: 13px; }
.contact { margin-top: 12px; padding: 10px 12px; border: 1px solid #2f6347; text-align: left; font-size: 11.5px; }
.contact li + li { margin-top: 3px; }
.contact :deep(svg) { color: #2f6347; }
.tpl :deep(.rs) { margin-bottom: 20px; }
.tpl :deep(h3) { padding-bottom: 2px; border-bottom: 1px solid #2f6347; font-family: 'Merriweather', 'Noto Sans Khmer', serif; font-size: 16px; font-weight: 400; color: #2f6347; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; } }
</style>
