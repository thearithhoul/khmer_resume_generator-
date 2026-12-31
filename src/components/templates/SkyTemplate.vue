<script setup>
import Icon from '../Icon.vue'
import ResumeSections from './ResumeSections.vue'
import RefGrid from './RefGrid.vue'
import { fitName, initials, isKhmer, useSections } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const { contact, refs } = useSections(props)
</script>

<template>
  <div class="tpl">
    <div class="backdrop" aria-hidden="true" />
    <aside>
      <div class="photo"><img v-if="resume.photo" :src="resume.photo" alt="" /><span v-else>{{ initials(resume.fullName) || 'CV' }}</span></div>
      <ResumeSections :resume="resume" :show="['summary', 'education', 'skills', 'languages']" bullets />
      <ResumeSections :resume="resume" :show="['interests']" />
    </aside>
    <main>
      <header>
        <h1 :class="{ tight: isKhmer(resume.fullName) }" :style="{ fontSize: fitName(resume.fullName, 41, 480) }">{{ resume.fullName }}</h1>
        <p class="role" :class="{ tight: isKhmer(resume.title) }">{{ resume.title }}</p>
        <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="14" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
      </header>
      <ResumeSections :resume="resume" :show="['experience', 'projects', 'awards']" />
      <section v-if="refs.length" class="rs">
        <h3><span>References</span></h3>
        <RefGrid :refs="refs" />
      </section>
    </main>
  </div>
</template>

<style scoped>
.tpl {
  --ink: #333132;
  position: relative;
  isolation: isolate;
  min-height: 297mm;
  background: #fff;
  color: var(--ink);
  font-family: 'Poppins', 'Noto Sans Khmer', sans-serif;
  font-size: 12.5px;
  line-height: 1.5;
  display: grid;
  grid-template-columns: 240px 1fr;
  column-gap: 44px;
  padding: 74px 34px 62px 62px;
}
p { margin: 0; }

/* Blue block at the top, dark band at the bottom */
.backdrop { position: absolute; z-index: -1; inset: 0; }
.backdrop::before { content: ''; position: absolute; left: 36px; top: 0; width: 266px; height: 46px; background: #bde1f9; }
.backdrop::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 46px; background: var(--ink); }

aside, main { min-width: 0; padding-top: 11px; }
.photo { width: 166px; height: 166px; margin: 0 0 36px 25px; border-radius: 50%; overflow: hidden; display: grid; place-items: center; background: #bde1f9; font-size: 50px; font-weight: 600; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }

header { min-height: 166px; margin-bottom: 36px; padding-top: 18px; }
h1 { margin: 0; font-weight: 300; line-height: 1.2; letter-spacing: 4px; text-transform: uppercase; overflow-wrap: anywhere; }
.role { margin-bottom: 10px; font-size: 17px; font-weight: 300; line-height: 1.4; letter-spacing: 2px; }
.tight { letter-spacing: 0; }
.contact { display: flex; flex-wrap: wrap; gap: 5px 18px; list-style: none; margin: 0; padding: 0; letter-spacing: .5px; }
.contact li { display: flex; align-items: center; gap: 8px; min-width: 0; }
.contact span { min-width: 0; overflow-wrap: anywhere; }

/* Headings: label, then a line to the edge */
.tpl :deep(h3) { display: flex; align-items: center; gap: 14px; margin-bottom: 10px; font-size: 16px; font-weight: 600; line-height: 1.4; text-transform: uppercase; }
.tpl :deep(h3 span) { min-width: 109px; }
main :deep(h3 span) { min-width: 117px; }
.tpl :deep(h3)::after { content: ''; flex: 1; height: 1px; background: var(--ink); }
.tpl :deep(.rs) { margin-bottom: 21px; }
aside :deep(.rs) { break-inside: avoid; }

aside :deep(.rs-summary p) { font-family: 'Montserrat', 'Noto Sans Khmer', sans-serif; font-size: 11.5px; line-height: 1.4; }
aside :deep(.rs-bullets) { margin: 0; padding-left: 22px; }
aside :deep(.rs-item) { display: flex; flex-direction: column; }
aside :deep(.rs-top) { display: contents; }
aside :deep(.rs-item b) { font-weight: 600; }
aside :deep(.rs-when) { order: 1; }
aside :deep(.rs-line) { order: 2; }

main :deep(.rs-item + .rs-item) { margin-top: 14px; }
main :deep(.rs-item b) { font-size: 14.5px; font-weight: 500; }
main :deep(.rs-when) { font-size: 11px; font-weight: 600; letter-spacing: 1.2px; }
main :deep(.rs-item ul) { padding-left: 18px; font-size: 11.5px; color: #4c4a4b; }
main :deep(.rs-item li) { margin-bottom: 1px; }
main :deep(.ref b) { font-size: 13px; }

/* A fixed backdrop repeats on every printed page */
@media print {
  .tpl { page: resume-bleed; min-height: 296mm; background: none; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
  .backdrop { position: fixed; }
}
</style>
