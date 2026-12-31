<script setup>
import { computed } from 'vue'
import Icon from '../Icon.vue'
import ResumeSections from './ResumeSections.vue'
import { initials, fitName, nameParts, useSections } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const { contact } = useSections(props)
const name = computed(() => nameParts(props.resume.fullName).filter(Boolean))
</script>

<template>
  <div class="tpl">
    <div class="backdrop" aria-hidden="true" />
    <aside>
      <div class="cutout">
        <div class="photo"><img v-if="resume.photo" :src="resume.photo" alt="" /><span v-else>{{ initials(resume.fullName) || 'CV' }}</span></div>
      </div>
      <ResumeSections :resume="resume" :show="['summary']" :titles="{ summary: 'About Me' }" icons />
      <section v-if="contact.length" class="rs">
        <h3><Icon name="contacts" /><span>Contact</span></h3>
        <div v-for="c in contact" :key="c.icon" class="contact"><Icon :name="c.icon" size="17" /><span><LinkText :text="c.text" :as="c.as" /></span></div>
      </section>
      <ResumeSections :resume="resume" :show="['skills', 'languages']" icons bullets />
      <ResumeSections :resume="resume" :show="['interests', 'references']" icons />
    </aside>
    <main>
      <header>
        <h1 :style="{ fontSize: fitName(resume.fullName, 54, 560) }"><span v-for="(n, i) in name" :key="i">{{ n }} </span></h1>
        <p class="role">{{ resume.title }}</p>
      </header>
      <ResumeSections :resume="resume" :show="['education', 'experience', 'projects', 'awards']" icons />
    </main>
  </div>
</template>

<style scoped>
.tpl {
  --ink: #333132;
  --top: 40px;
  position: relative;
  isolation: isolate;
  min-height: 297mm;
  background: #fff;
  color: var(--ink);
  font-family: 'Poppins', 'Noto Sans Khmer', sans-serif;
  font-size: 12.5px;
  line-height: 1.45;
  display: grid;
  grid-template-columns: 327px 1fr;
  padding: var(--top) 0 26px;
}
p { margin: 0; }
.backdrop { position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg, #fff 38px, var(--ink) 0 327px, #fff 0); }

/* The dark column starts behind the photo, with a white circle cut out of it */
aside { position: relative; padding: 310px 26px 0 65px; color: #fff; }
.cutout { position: absolute; left: 0; top: calc(var(--top) * -1); width: 330px; height: 184px; background: #fff; }
.cutout::before { content: ''; position: absolute; left: 35px; top: 37px; width: 295px; height: 295px; border-radius: 50%; background: #fff; }
.photo { position: absolute; left: 43px; top: 44px; width: 279px; height: 279px; border: 5px solid var(--ink); border-radius: 50%; overflow: hidden; display: grid; place-items: center; background: #ede8e2; color: var(--ink); font-size: 76px; font-weight: 700; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }

main { min-width: 0; padding: 0 42px 0 35px; }
header { min-height: 284px; margin-bottom: 26px; padding-top: 76px; }
h1 { margin: 0; font-weight: 700; line-height: 1; letter-spacing: -.5px; overflow-wrap: anywhere; }
h1 span { display: block; }
.role { margin-top: 12px; font-size: 21px; line-height: 1.4; }

.tpl :deep(h3) { display: flex; align-items: center; gap: 13px; margin-bottom: 9px; font-size: 20px; font-weight: 700; line-height: 1.35; }
.tpl :deep(h3 svg) { width: 28px; height: 28px; }
.tpl :deep(.rs) { margin-bottom: 16px; }
aside :deep(.rs) { break-inside: avoid; }

.contact { display: flex; align-items: center; gap: 13px; padding-left: 9px; font-size: 13px; overflow-wrap: anywhere; }
.contact + .contact { margin-top: 4px; }
.contact span { min-width: 0; }
aside :deep(.rs-summary p) { font-size: 12px; }
aside :deep(.rs-bullets) { margin: 0; padding-left: 28px; }
aside :deep(.rs-bullets li) { margin-bottom: 2px; }

/* Entries: dates first, beside a line with a dot at each end */
main :deep(.rs-item) { position: relative; display: flex; flex-direction: column; margin: 0; padding-left: 44px; }
main :deep(.rs-item + .rs-item) { margin-top: 13px; }
main :deep(.rs-item)::before {
  content: ''; position: absolute; left: 10px; top: 6px; bottom: 4px; width: 8px;
  background:
    radial-gradient(circle, var(--ink) 3.6px, transparent 4px) top / 8px 8px no-repeat,
    radial-gradient(circle, var(--ink) 3.6px, transparent 4px) bottom / 8px 8px no-repeat,
    linear-gradient(var(--ink), var(--ink)) center / 2px calc(100% - 6px) no-repeat;
}
main :deep(.rs-top) { display: contents; }
main :deep(.rs-when) { order: -1; white-space: normal; font-size: 15px; font-weight: 700; }
main :deep(.rs-when)::before { content: '('; }
main :deep(.rs-when)::after { content: ')'; }
main :deep(.rs-item b) { font-weight: 700; text-transform: uppercase; }
main :deep(.rs-item ul) { padding-left: 24px; }
main :deep(.rs-item li) { margin-bottom: 1px; }
/* Projects and awards: status or year beside the title */
main :deep(:is(.rs-projects, .rs-awards) .rs-top) { display: flex; }
main :deep(:is(.rs-projects, .rs-awards) .rs-when) { order: 0; font-size: 12.5px; }

/* Education: school in bold, then degree */
main :deep(.rs-education .rs-sub) { font-weight: 700; text-transform: uppercase; }
main :deep(.rs-education .rs-item:has(.rs-sub) b) { order: 1; font-weight: 400; text-transform: none; }
main :deep(.rs-education .rs-line) { order: 2; }

/* A fixed backdrop repeats on every printed page, all the way to the bottom */
@media print {
  .tpl { page: resume-bleed; min-height: 296mm; background: none; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
  .backdrop { position: fixed; }
}
</style>
