<script setup>
import { computed } from 'vue'
import Icon from '../Icon.vue'
import ResumeSections from './ResumeSections.vue'
import { fitName, initials, nameParts, useSections } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const { contact } = useSections(props)
const name = computed(() => nameParts(props.resume.fullName).filter(Boolean))
</script>

<template>
  <div class="tpl">
    <header>
      <div class="who">
        <h1 :style="{ fontSize: fitName(resume.fullName, 36, 340) }"><span v-for="(n, i) in name" :key="i">{{ n }} </span></h1>
        <p class="role">{{ resume.title }}</p>
      </div>
      <div class="photo"><img v-if="resume.photo" :src="resume.photo" alt="" /><span v-else>{{ initials(resume.fullName) || 'CV' }}</span></div>
      <ul class="contact"><li v-for="c in contact" :key="c.icon"><span><LinkText :text="c.text" :as="c.as" /></span><Icon :name="c.icon" size="15" /></li></ul>
    </header>
    <main>
      <ResumeSections :resume="resume" :show="['summary', 'experience', 'education', 'projects', 'skills']" :titles="{ experience: 'Work Experience', skills: 'Key Skills' }" bullets one-line />
      <div class="pairs"><ResumeSections :resume="resume" :show="['awards', 'languages', 'references', 'interests']" bullets /></div>
    </main>
  </div>
</template>

<style scoped>
.tpl {
  --top: 40px; /* top margin of each printed page; the header covers it on the first */
  min-height: 297mm;
  background: #fff;
  color: #1e1e1e;
  font-family: 'DM Sans', 'Noto Sans Khmer', sans-serif;
  font-size: 13px;
  line-height: 1.4;
  padding: var(--top) 0 24px;
}
p { margin: 0; }

header { display: grid; grid-template-columns: 1fr 137px 1fr; align-items: center; gap: 20px; min-height: 207px; margin: calc(var(--top) * -1) 0 24px; padding: 24px 55px; background: #f3f5f7; }
.who { min-width: 0; }
h1 { margin: 0; font-family: 'Figtree', 'Noto Sans Khmer', sans-serif; font-weight: 700; line-height: 1; color: #000; text-transform: uppercase; overflow-wrap: anywhere; }
h1 span { display: block; }
.role { margin-top: 7px; font-size: 16px; }
.photo { width: 137px; height: 137px; border-radius: 50%; overflow: hidden; display: grid; place-items: center; background: #dadbdc; font: 700 42px 'Figtree', 'Noto Sans Khmer', sans-serif; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.contact { min-width: 0; list-style: none; margin: 0; padding: 0; font-size: 12.5px; letter-spacing: .5px; }
.contact li { display: flex; align-items: center; justify-content: flex-end; gap: 7px; text-align: right; }
.contact li + li { margin-top: 5px; }
.contact span { min-width: 0; overflow-wrap: anywhere; }

main { padding: 0 55px; }
.tpl :deep(.rs) { margin-bottom: 16px; }
/* Headings: label, then a thin line to the edge */
.tpl :deep(h3) { display: flex; align-items: center; gap: 16px; margin-bottom: 7px; font-family: 'Figtree', 'Noto Sans Khmer', sans-serif; font-size: 16px; font-weight: 700; color: #000; text-transform: uppercase; }
.tpl :deep(h3 span) { min-width: 148px; }
.tpl :deep(h3)::after { content: ''; flex: 1; height: 1px; background: #c7c8ca; }
.tpl :deep(b), .tpl :deep(.rs-when) { font-weight: 700; }
.tpl :deep(b) { font-size: 13.5px; }
.tpl :deep(.rs ul) { margin-top: 1px; padding-left: 23px; }
.tpl :deep(.rs li) { margin-bottom: 0; }
main :deep(.rs-education .rs-line) { display: list-item; margin-left: 23px; list-style: disc; }
main :deep(.rs-skills ul) { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px 36px; }

/* Short sections share a row; one left on its own takes the full width */
.pairs { display: grid; grid-template-columns: 1fr 1fr; column-gap: 40px; }
.pairs :deep(.rs) { min-width: 0; break-inside: avoid; }
.pairs :deep(.rs:last-child:nth-child(odd)) { grid-column: 1 / -1; }
.pairs :deep(h3 span) { min-width: 0; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; -webkit-box-decoration-break: clone; box-decoration-break: clone; } }
</style>
