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
    <header>
      <div class="intro">
        <p class="role">{{ resume.title }}</p>
        <h1>{{ resume.fullName }}</h1>
        <p v-if="resume.summary" class="summary"><LinkText :text="resume.summary" /></p>
      </div>
      <div v-if="resume.photo" class="photo"><img :src="resume.photo" alt="" /></div>
    </header>
    <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
    <div class="cols">
      <aside><ResumeSections :resume="resume" :show="['education', 'skills', 'languages', 'references', 'interests']" chips /></aside>
      <main><ResumeSections :resume="resume" :show="['experience', 'projects', 'awards']" /></main>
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
  border-top: 9px solid #161616;
  padding: 30px 38px 34px;
}
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 7px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
header { display: flex; border: 1.5px solid #161616; border-radius: 14px; overflow: hidden; }
.intro { flex: 1; padding: 20px 24px 22px; }
.photo { width: 168px; border-left: 1.5px solid #161616; filter: grayscale(1); position: relative; }
.photo img { position: absolute; inset: 0; }
.role { display: inline-block; padding: 2px 12px; border: 1.5px solid #161616; border-radius: 99px; font-size: 12.5px; }
h1 { margin: 6px 0 4px; font-family: 'Oswald', 'Noto Sans Khmer', sans-serif; font-size: 50px; font-weight: 700; line-height: 1.25; }
.summary { font-size: 13px; }
.contact { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 18px; margin: 16px 0; padding: 10px 4px; border-block: 3px solid #161616; }
.cols { display: grid; grid-template-columns: 232px 1fr; gap: 26px; }
aside :deep(.rs) { margin-bottom: 12px; padding: 13px 16px 14px; border: 1.5px solid #161616; border-radius: 14px; break-inside: avoid; }
aside :deep(.rs-languages .rs-item) { display: flex; justify-content: space-between; margin: 0; }
main { padding-top: 10px; }
main :deep(.rs) { margin-bottom: 20px; }
.tpl :deep(h3) { font-family: 'Oswald', 'Noto Sans Khmer', sans-serif; font-size: 17px; font-weight: 500; line-height: 1.4; }
.tpl :deep(.rs-chips li) { margin: 0; padding: 2px 10px; border: 1px solid #161616; border-radius: 99px; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; } }
</style>
