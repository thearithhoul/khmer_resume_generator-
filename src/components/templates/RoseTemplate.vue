<script setup>
// Layout adapted from the "Pikachu" template in Reactive Resume (MIT), github.com/reactive-resume/reactive-resume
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
      <div class="photo"><img v-if="resume.photo" :src="resume.photo" alt="" /><span v-else>{{ initials(resume.fullName) || 'CV' }}</span></div>
      <ResumeSections :resume="resume" :show="['skills', 'education', 'languages', 'references', 'interests']" />
    </aside>
    <main>
      <header>
        <h1>{{ resume.fullName }}</h1>
        <p class="role">{{ resume.title }}</p>
        <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
      </header>
      <ResumeSections :resume="resume" :show="['summary', 'experience', 'projects', 'awards']" />
    </main>
  </div>
</template>

<style scoped>
.tpl {
  min-height: 297mm;
  background: #fff;
  color: #22252a;
  font-family: 'Open Sans', 'Noto Sans Khmer', sans-serif;
  font-size: 12px;
  line-height: 1.5;
  display: grid;
  grid-template-columns: 206px 1fr;
  gap: 34px;
  padding: 32px 38px;
}
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 6px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.photo { width: 128px; height: 128px; margin-bottom: 24px; border-radius: 8px; background: #f3e1e6; color: #96485f; font: 700 42px 'Merriweather', serif; }
header { padding: 24px 30px; margin-bottom: 24px; border-radius: 8px; background: #96485f; color: #fff; }
h1 { margin: 0; font-family: 'Merriweather', 'Noto Sans Khmer', serif; font-size: 28px; font-weight: 400; line-height: 1.35; }
.role { padding-bottom: 8px; margin-bottom: 8px; border-bottom: 1px solid #d9b3bf; font-size: 14px; }
.contact { display: flex; flex-wrap: wrap; gap: 2px 16px; }
.tpl :deep(.rs) { margin-bottom: 20px; }
.tpl :deep(h3) { padding-bottom: 2px; border-bottom: 1px solid #96485f; font-family: 'Merriweather', 'Noto Sans Khmer', serif; font-size: 15.5px; font-weight: 400; color: #96485f; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; } }
</style>
