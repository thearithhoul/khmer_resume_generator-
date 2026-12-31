<script setup>
import { computed } from 'vue'
import Icon from '../Icon.vue'
import ResumeSections from './ResumeSections.vue'
import { initials, nameParts, useSections } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const { contact } = useSections(props)
const name = computed(() => nameParts(props.resume.fullName))
</script>

<template>
  <div class="tpl">
    <header>
      <div>
        <h1><span>{{ name[0] }}</span> <span v-if="name[1]" class="last">{{ name[1] }}</span></h1>
        <p class="role">{{ resume.title }}</p>
      </div>
      <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
    </header>
    <div class="cols">
      <main>
        <p v-if="resume.summary" class="summary"><LinkText :text="resume.summary" /></p>
        <ResumeSections :resume="resume" :show="['experience', 'projects', 'awards']" />
      </main>
      <aside>
        <div class="photo"><img v-if="resume.photo" :src="resume.photo" alt="" /><span v-else>{{ initials(resume.fullName) || 'CV' }}</span></div>
        <ResumeSections :resume="resume" :show="['skills', 'education', 'languages', 'references', 'interests']" />
      </aside>
    </div>
  </div>
</template>

<style scoped>
.tpl {
  min-height: 297mm;
  background: #fff;
  color: #22252a;
  font-family: 'Inter', 'Noto Sans Khmer', sans-serif;
  font-size: 12px;
  line-height: 1.5;
  border-top: 16px solid #c01f2b;
  padding: 32px 40px 34px;
}
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 7px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
header { display: flex; justify-content: space-between; align-items: center; gap: 24px; margin-bottom: 22px; }
h1 { margin: 0; font-size: 36px; font-weight: 700; line-height: 1.15; letter-spacing: -0.03em; }
.last { color: #c01f2b; }
.role { margin-top: 4px; font-size: 15px; }
.contact { flex-shrink: 0; font-size: 11.5px; }
.contact :deep(svg) { color: #c01f2b; }
.cols { display: grid; grid-template-columns: 1fr 200px; gap: 30px; }
.summary { padding: 18px 20px; margin-bottom: 22px; background: #c01f2b; color: #fff; font-size: 13px; }
.photo { height: 214px; margin-bottom: 22px; background: #f0e6e6; color: #c01f2b; font-size: 60px; font-weight: 700; }
.tpl :deep(.rs) { margin-bottom: 20px; }
.tpl :deep(h3) { padding-bottom: 4px; border-bottom: 2px solid #22252a; font-size: 15px; font-weight: 700; }
main :deep(.rs-sub) { color: #a81a25; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; } }
</style>
