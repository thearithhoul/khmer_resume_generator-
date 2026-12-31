<script setup>
// Layout adapted from the "Chikorita" template in Reactive Resume (MIT), github.com/reactive-resume/reactive-resume
import Icon from '../Icon.vue'
import ResumeSections from './ResumeSections.vue'
import { initials, useSections } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const { contact } = useSections(props)
</script>

<template>
  <div class="tpl">
    <main>
      <header>
        <div class="photo">
          <img v-if="resume.photo" :src="resume.photo" alt="" />
          <span v-else>{{ initials(resume.fullName) || 'CV' }}</span>
        </div>
        <div>
          <h1>{{ resume.fullName }}</h1>
          <p class="role">{{ resume.title }}</p>
          <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
        </div>
      </header>
      <ResumeSections :resume="resume" :show="['summary', 'experience', 'projects', 'awards']" khmer />
    </main>
    <aside>
      <ResumeSections :resume="resume" :show="['skills', 'education', 'languages', 'references', 'interests']" khmer />
    </aside>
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
  display: grid;
  grid-template-columns: 1fr 31%;
}
main { padding: 38px 34px 34px 38px; }
aside { padding: 38px 28px 34px; background: #8a4458; color: #fff; }
header { display: flex; align-items: center; gap: 18px; margin-bottom: 24px; }
.photo { width: 108px; height: 108px; border-radius: 6px; background: #f1e4e8; color: #8a4458; font: 600 34px 'Playfair Display', serif; }
h1 { margin: 0; font-family: 'Playfair Display', 'Noto Sans Khmer', serif; font-size: 28px; font-weight: 600; line-height: 1.35; }
.role { font-size: 14px; }
.contact { display: flex; flex-wrap: wrap; gap: 1px 14px; margin-top: 5px; }
.contact :deep(svg) { color: #8a4458; }
.tpl :deep(.rs) { margin-bottom: 20px; }
.tpl :deep(h3) { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; padding-bottom: 3px; border-bottom: 1px solid currentColor; font-size: 14px; font-weight: 700; color: #8a4458; }
.tpl :deep(h3 span:last-child) { font-family: 'Playfair Display', serif; font-weight: 600; }
.tpl aside :deep(h3) { color: #fff; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; } }
</style>
