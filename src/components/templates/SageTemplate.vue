<script setup>
import ResumeSections from './ResumeSections.vue'
import { initials, useSections } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const { contact } = useSections(props)

// Wide letter spacing pulls Khmer syllables apart
const khmer = t => /[\u1780-\u17ff]/.test(t || '')

// Dotted ring in the footer: rows of dots that shrink towards one side
const dots = [26, 32, 38, 44].flatMap((r, ring) => Array.from({ length: 30 }, (_, i) => {
  const a = (i + (ring % 2) / 2) * Math.PI / 15
  return { x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a), r: 0.5 + 0.75 * (1 - Math.cos(a - 0.6)) }
}))
</script>

<template>
  <div class="tpl">
    <div class="backdrop" aria-hidden="true">
      <svg class="dots" viewBox="0 0 100 100"><circle v-for="(d, i) in dots" :key="i" :cx="d.x" :cy="d.y" :r="d.r" /></svg>
      <i class="slash" /><i class="slash" /><i class="strip" />
    </div>
    <header>
      <div class="photo"><img v-if="resume.photo" :src="resume.photo" alt="" /><span v-else>{{ initials(resume.fullName) || 'CV' }}</span></div>
      <h1 :class="{ tight: khmer(resume.fullName) }">{{ resume.fullName }}</h1>
      <p class="role" :class="{ tight: khmer(resume.title) }">{{ resume.title }}</p>
      <ResumeSections :resume="resume" :show="['summary']" :titles="{ summary: 'About Me' }" icons />
    </header>
    <aside>
      <ResumeSections :resume="resume" :show="['skills', 'languages', 'education']" bullets />
      <section v-if="contact.length" class="rs">
        <h3>Contact</h3>
        <ul><li v-for="c in contact" :key="c.icon"><LinkText :text="c.text" :as="c.as" /></li></ul>
      </section>
      <ResumeSections :resume="resume" :show="['interests']" bullets />
    </aside>
    <main>
      <ResumeSections :resume="resume" :show="['experience', 'projects', 'awards', 'references']" :titles="{ experience: 'Work Experience' }" />
    </main>
  </div>
</template>

<style scoped>
.tpl {
  --green: #5f7263;
  --side: 340px;
  --top: 32px; /* top margin of each printed page; the header covers it on the first */
  position: relative;
  isolation: isolate;
  min-height: 297mm;
  background: #fff;
  color: #4d5a51;
  font-family: 'Open Sans', 'Noto Sans Khmer', sans-serif;
  font-size: 12px;
  line-height: 1.5;
  display: grid;
  grid-template-columns: var(--side) 1fr;
  grid-template-rows: auto 1fr;
  padding: var(--top) 0 60px;
}
p { margin: 0; }

/* Grey side column and footer artwork */
.backdrop { position: absolute; z-index: -1; inset: 0; overflow: hidden; background: linear-gradient(90deg, #e4e5e3 var(--side), #fff 0); }
.strip, .slash { position: absolute; bottom: 0; height: 38px; background: var(--green); }
.strip { right: 0; width: 200px; clip-path: polygon(20px 0, 100% 0, 100% 100%, 0 100%); }
.slash { right: 194px; width: 30px; clip-path: polygon(20px 0, 100% 0, 10px 100%, 0 100%); }
.slash + .slash { right: 212px; }
.dots { position: absolute; right: 228px; bottom: -36px; width: 112px; height: 112px; fill: var(--green); }

header { grid-column: 1 / -1; position: relative; min-height: 282px; margin: calc(var(--top) * -1) 0 0 174px; padding: 38px 48px 26px 166px; background: var(--green); color: #fff; }
.photo { position: absolute; left: -136px; top: 38px; width: 272px; height: 272px; border: 13px solid var(--green); border-radius: 50%; overflow: hidden; display: grid; place-items: center; background: #cfd6d0; color: var(--green); font: 600 72px 'Poppins', 'Noto Sans Khmer', sans-serif; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
h1 { margin: 0; font-family: 'Poppins', 'Noto Sans Khmer', sans-serif; font-size: 36px; font-weight: 600; line-height: 1.25; letter-spacing: 2px; text-transform: uppercase; overflow-wrap: anywhere; }
.role { margin: 4px 0 16px; font-family: 'Poppins', 'Noto Sans Khmer', sans-serif; font-size: 17px; line-height: 1.4; letter-spacing: 2.5px; text-transform: uppercase; }
header .tight { letter-spacing: 0; }

.tpl :deep(h3) { font-family: 'Poppins', 'Noto Sans Khmer', sans-serif; font-size: 14.5px; font-weight: 600; line-height: 1.5; letter-spacing: 1.2px; text-transform: uppercase; }
header :deep(h3) { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; font-size: 16px; letter-spacing: 2px; }
header :deep(h3 svg) { width: 24px; height: 24px; padding: 3px; border-radius: 50%; background: #fff; color: var(--green); }
header :deep(.rs-body) { line-height: 1.7; }

aside { padding: 50px 36px 0 42px; }
main { min-width: 0; padding: 50px 48px 0 46px; }
aside :deep(.rs), main :deep(.rs) { margin-bottom: 15px; }
aside :deep(.rs) { break-inside: avoid; }
aside :deep(li) { margin-bottom: 2px; }
aside :deep(h3) { margin-bottom: 9px; padding: 3px 12px 3px 34px; background: #fff; color: var(--green); }
aside :deep(.rs > ul), aside :deep(.rs-body) { margin: 0; padding-left: 16px; overflow-wrap: anywhere; }
aside :deep(ul) { padding-left: 16px; }
aside :deep(.rs > ul) { padding-left: 32px; }
main :deep(h3) { margin-bottom: 12px; padding: 3px 10px; background: var(--green); color: #fff; }
main :deep(.rs-body) { padding: 0 6px; }

/* Entries: title, then place, then dates */
.tpl :deep(.rs-item) { display: flex; flex-direction: column; }
.tpl :deep(.rs-top) { display: contents; }
.tpl :deep(.rs-item b) { font-family: 'Poppins', 'Noto Sans Khmer', sans-serif; font-size: 12.5px; font-weight: 600; text-transform: uppercase; color: #46564a; }
main :deep(.rs-sub) { font-weight: 600; }
.tpl :deep(.rs-when) { order: 1; }
.tpl :deep(.rs-item ul), .tpl :deep(.rs-line) { order: 2; }

/* A fixed backdrop repeats on every printed page, all the way to the bottom */
@media print {
  .tpl { page: resume-bleed; min-height: 296mm; background: none; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
  .backdrop { position: fixed; }
}
</style>
