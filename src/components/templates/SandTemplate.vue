<script setup>
import Icon from '../Icon.vue'
import ResumeSections from './ResumeSections.vue'
import { initials, useSections } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const { contact } = useSections(props)
</script>

<template>
  <div class="tpl">
    <div class="backdrop" aria-hidden="true"><i /></div>
    <aside>
      <div class="photo"><img v-if="resume.photo" :src="resume.photo" alt="" /><span v-else>{{ initials(resume.fullName) || 'CV' }}</span></div>
      <section v-if="contact.length" class="rs">
        <h3>Contact</h3>
        <div class="contact"><div v-for="c in contact" :key="c.icon"><i><Icon :name="c.icon" size="13" /></i><span><LinkText :text="c.text" :as="c.as" /></span></div></div>
      </section>
      <ResumeSections :resume="resume" :show="['education', 'skills', 'awards', 'languages']" bullets />
    </aside>
    <main>
      <header>
        <h1>{{ resume.fullName }}</h1>
        <p v-if="resume.title" class="role">{{ resume.title }}</p>
      </header>
      <ResumeSections :resume="resume" :show="['summary', 'experience', 'projects', 'references', 'interests']" :titles="{ summary: 'Profile', experience: 'Work Experience' }" />
    </main>
  </div>
</template>

<style scoped>
.tpl {
  --sand: #c4b9a3;
  --side: 324px; /* right edge of the sand column */
  position: relative;
  isolation: isolate;
  min-height: 297mm;
  background: #f4f4f2;
  color: #1d1c1a;
  font-family: 'Lexend', 'Noto Sans Khmer', sans-serif;
  font-size: 12px;
  font-weight: 300;
  line-height: 1.5;
  display: grid;
  grid-template-columns: var(--side) 1fr;
  padding: 44px 0 40px;
}
p { margin: 0; }
.backdrop { position: absolute; z-index: -1; inset: 0; background: #f4f4f2; }
.backdrop i { position: absolute; left: 13px; top: 21px; bottom: 21px; width: calc(var(--side) - 13px); background: var(--sand); }

aside { padding: 12px 34px 0 46px; }
.photo { width: 232px; height: 254px; margin: 0 auto 20px; border: 10px solid #f4f4f2; border-radius: 18px; overflow: hidden; display: grid; place-items: center; background: #ddd7c9; font-size: 64px; font-weight: 700; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }

main { min-width: 0; padding: 18px 26px 0 0; }
header { min-height: 224px; margin-bottom: 44px; padding: 24px 30px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; background: #dcd7c9; }
h1 { margin: 0; max-width: 100%; font-family: 'League Spartan', 'Noto Sans Khmer', sans-serif; font-size: 52px; font-weight: 700; line-height: 1.15; overflow-wrap: anywhere; }
.role { margin-top: 12px; padding-top: 12px; min-width: 240px; border-top: 3px solid #1d1c1a; font-size: 19px; line-height: 1.4; }

.tpl :deep(.rs) { margin-bottom: 17px; }
main :deep(.rs) { margin-left: 22px; margin-right: 24px; }
aside :deep(.rs) { break-inside: avoid; }
.tpl :deep(h3) { margin-bottom: 7px; font-size: 19px; font-weight: 700; line-height: 1.35; text-transform: uppercase; }
.tpl :deep(b) { font-weight: 700; }

.contact > div { display: flex; align-items: center; gap: 12px; overflow-wrap: anywhere; }
.contact > div + div { margin-top: 5px; }
.contact span { min-width: 0; }
.contact i { display: grid; place-items: center; flex-shrink: 0; width: 20px; height: 20px; border-radius: 50%; background: #1d1c1a; color: var(--sand); }

aside :deep(.rs-bullets) { margin: 0; padding-left: 22px; }
aside :deep(.rs-bullets li) { margin-bottom: 1px; }
aside :deep(.rs-languages .rs-bullets) { list-style: none; padding: 0; }
/* Title, then place, then dates */
aside :deep(.rs-item) { display: flex; flex-direction: column; }
aside :deep(.rs-top) { display: contents; }
aside :deep(.rs-when) { order: 1; }
aside :deep(.rs-line) { order: 2; }

/* Main entries: title over company, dates on the right, then a rule and plain lines */
main :deep(.rs-item) { display: grid; grid-template-columns: 1fr auto; column-gap: 20px; }
main :deep(.rs-item + .rs-item) { margin-top: 16px; }
main :deep(.rs-top) { display: contents; }
main :deep(.rs-when) { grid-area: 1 / 2 / span 2; max-width: 120px; white-space: normal; text-align: center; }
main :deep(.rs-sub) { grid-column: 1; }
main :deep(.rs-experience .rs-sub) { font-weight: 700; }
main :deep(.rs-item ul) { grid-column: 1 / -1; list-style: none; margin-top: 8px; padding: 9px 0 0; border-top: 2px solid #1d1c1a; }
main :deep(.rs-line) { grid-column: 1 / -1; }

/* A fixed backdrop repeats on every printed page, all the way to the bottom */
@media print {
  .tpl { page: resume-bleed; min-height: 296mm; background: none; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
  .backdrop { position: fixed; }
}
</style>
