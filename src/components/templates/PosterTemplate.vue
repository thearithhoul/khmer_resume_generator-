<script setup>
import Icon from '../Icon.vue'
import ResumeSections from './ResumeSections.vue'
import { useSections } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const { contact } = useSections(props)
</script>

<template>
  <div class="tpl">
    <div class="spine"><h1>{{ resume.fullName }}</h1></div>
    <div class="sheet-body">
      <header>
        <div v-if="resume.photo" class="photo"><img :src="resume.photo" alt="" /></div>
        <div>
          <p class="role">{{ resume.title }}</p>
          <p v-if="resume.summary" class="summary"><LinkText :text="resume.summary" /></p>
        </div>
      </header>
      <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
      <div class="cols">
        <main><ResumeSections :resume="resume" :show="['experience', 'projects']" /></main>
        <aside><ResumeSections :resume="resume" :show="['skills', 'education', 'languages', 'awards', 'references', 'interests']" /></aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tpl {
  min-height: 297mm;
  background: #ddd6c8;
  color: #171614;
  font-family: 'Lato', 'Noto Sans Khmer', sans-serif;
  font-size: 12px;
  line-height: 1.5;
  display: grid;
  grid-template-columns: auto 1fr;
}
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 7px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.spine { border-right: 1.5px solid #171614; padding: 34px 28px 0 20px; }
h1 { margin: 0; max-height: 270mm; writing-mode: vertical-rl; transform: rotate(180deg); text-align: right; font-family: 'Oswald', 'Noto Sans Khmer', sans-serif; font-size: 82px; font-weight: 700; line-height: 1.12; text-transform: uppercase; letter-spacing: -0.02em; }
.sheet-body { min-width: 0; padding: 38px 38px 34px 28px; }
header { display: flex; gap: 22px; margin-bottom: 22px; }
.photo { width: 140px; height: 168px; filter: grayscale(1); }
.role { font-family: 'Oswald', 'Noto Sans Khmer', sans-serif; font-size: 27px; font-weight: 500; line-height: 1.35; }
.summary { margin-top: 8px; font-size: 13.5px; }
.contact { display: flex; flex-wrap: wrap; gap: 3px 18px; padding: 9px 14px; margin-bottom: 24px; background: #171614; color: #f3eee3; font-size: 11.5px; }
.cols { display: grid; grid-template-columns: 1.6fr 1fr; gap: 28px; }
.tpl :deep(.rs) { margin-bottom: 20px; }
.tpl :deep(h3) { font-family: 'Oswald', 'Noto Sans Khmer', sans-serif; font-size: 18px; font-weight: 500; line-height: 1.4; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; } }
</style>
