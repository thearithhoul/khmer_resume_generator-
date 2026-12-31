<script setup>
import { computed } from 'vue'
import Icon from '../Icon.vue'
import ResumeSections from './ResumeSections.vue'
import { initials, isKhmer, join, nameParts, useSections } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const { contact, refs } = useSections(props)
const name = computed(() => nameParts(props.resume.fullName).filter(Boolean))
// Shrink the name when its longest word would not fit on one line
const nameSize = computed(() => {
  const longest = Math.max(1, ...(props.resume.fullName || '').split(/[\s-]+/).filter(w => !isKhmer(w)).map(w => w.length))
  return `${Math.max(24, Math.min(50, 540 / longest))}px`
})
</script>

<template>
  <div class="tpl">
    <div class="backdrop" aria-hidden="true" />
    <aside>
      <div class="photo"><img v-if="resume.photo" :src="resume.photo" alt="" /><span v-else>{{ initials(resume.fullName) || 'CV' }}</span></div>
      <section v-if="contact.length" class="rs">
        <h3><Icon name="phone" /><span>Contact</span></h3>
        <div v-for="c in contact" :key="c.icon" class="contact"><Icon :name="c.icon" size="18" /><span><LinkText :text="c.text" :as="c.as" /></span></div>
      </section>
      <ResumeSections :resume="resume" :show="['education', 'skills', 'languages']" icons bullets />
      <ResumeSections :resume="resume" :show="['interests']" icons />
    </aside>
    <main>
      <header>
        <h1 :style="{ fontSize: nameSize }"><span v-for="(n, i) in name" :key="i">{{ n }} </span></h1>
        <p class="role" :class="{ tight: isKhmer(resume.title) }">{{ resume.title }}</p>
      </header>
      <ResumeSections :resume="resume" :show="['summary', 'experience', 'projects', 'awards']" :titles="{ summary: 'About Me' }" icons />
      <section v-if="refs.length" class="rs">
        <h3><Icon name="people" /><span>References</span></h3>
        <div class="refs">
          <div v-for="(r, i) in refs" :key="i" class="ref">
            <b>{{ r.name }}</b>
            <p>{{ join([r.company, r.position], ' / ') }}</p>
            <p v-if="r.phone" class="reach"><strong>Phone:</strong> <LinkText :text="r.phone" as="phone" /></p>
            <p v-if="r.email" class="reach"><strong>Email:</strong> <LinkText :text="r.email" /></p>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.tpl {
  --navy: #163853;
  --side: 290px;
  position: relative;
  isolation: isolate;
  min-height: 297mm;
  background: #fff;
  color: #2a2d2f;
  font-family: 'Poppins', 'Noto Sans Khmer', sans-serif;
  font-size: 13px;
  line-height: 1.45;
  display: grid;
  grid-template-columns: var(--side) 1fr;
  padding: 40px 0 28px;
}
p { margin: 0; }
.backdrop { position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg, var(--navy) var(--side), #fff 0); }

aside { padding: 7px 24px 0 43px; color: #fff; }
.photo { width: 200px; height: 200px; margin: 0 0 40px 2px; border: 5px solid #fff; border-radius: 50%; overflow: hidden; display: grid; place-items: center; background: #dfe5ea; color: var(--navy); font: 900 58px 'Inter Tight', 'Noto Sans Khmer', sans-serif; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }

main { min-width: 0; padding: 0 56px 0 43px; }
header { min-height: 207px; margin-bottom: 40px; padding: 36px 0 10px; }
h1 { margin: 0; font-family: 'Inter Tight', 'Noto Sans Khmer', sans-serif; font-weight: 900; line-height: 1.04; letter-spacing: .5px; text-transform: uppercase; overflow-wrap: anywhere; }
h1 span { display: block; }
.role { margin-top: 12px; font-family: 'Inter Tight', 'Noto Sans Khmer', sans-serif; font-size: 22px; font-weight: 500; line-height: 1.35; letter-spacing: 2px; }
.role.tight { letter-spacing: 0; }

/* Headings: round icon, then spaced capitals */
.tpl :deep(h3) { display: flex; align-items: center; gap: 12px; margin-bottom: 11px; font-family: 'Jost', 'Noto Sans Khmer', sans-serif; font-size: 17.5px; font-weight: 700; line-height: 1.3; letter-spacing: 2.6px; text-transform: uppercase; }
.tpl :deep(h3 svg) { width: 30px; height: 30px; padding: 6px; border-radius: 50%; }
aside :deep(h3 svg) { background: #fff; color: var(--navy); }
main :deep(h3 svg) { background: var(--navy); color: #fff; }
.tpl :deep(.rs) { margin-bottom: 20px; }
aside :deep(.rs) { break-inside: avoid; }

.contact { display: flex; align-items: center; gap: 17px; padding-left: 6px; overflow-wrap: anywhere; }
.contact + .contact { margin-top: 6px; }
.contact span { min-width: 0; }
aside :deep(.rs-body) { padding-left: 9px; }
aside :deep(.rs-bullets) { margin: 0; padding-left: 14px; }
aside :deep(.rs-bullets li) { margin-bottom: 5px; }

/* Education: school in bold, then degree, then dates */
aside :deep(.rs-item) { display: flex; flex-direction: column; font-family: 'Lato', 'Noto Sans Khmer', sans-serif; }
aside :deep(.rs-item + .rs-item) { margin-top: 13px; }
aside :deep(.rs-top) { display: contents; }
aside :deep(.rs-sub), aside :deep(.rs-item:not(:has(.rs-sub)) b) { font-weight: 700; }
aside :deep(.rs-item b) { order: 1; font-weight: 400; }
aside :deep(.rs-when) { order: 2; }
aside :deep(.rs-line) { order: 3; }

/* Entries on a timeline */
main :deep(.rs-item) { position: relative; display: grid; grid-template-columns: 1fr auto; column-gap: 16px; margin: 0 0 0 15px; padding: 0 0 14px 15px; font-family: 'Montserrat', 'Noto Sans Khmer', sans-serif; font-size: 11.5px; }
main :deep(.rs-item:last-child) { padding-bottom: 0; }
main :deep(.rs-item)::before { content: ''; position: absolute; left: -.75px; top: 9px; bottom: 0; width: 1.5px; background: var(--navy); }
main :deep(.rs-item:not(:last-child))::before { bottom: -9px; }
main :deep(.rs-item)::after { content: ''; position: absolute; left: -4.5px; top: 5px; width: 9px; height: 9px; border-radius: 50%; background: var(--navy); }
main :deep(.rs-top) { display: contents; }
main :deep(.rs-item b) { grid-column: 1 / -1; font-size: 13.5px; font-weight: 500; }
main :deep(.rs-sub) { grid-area: 2 / 1; font-size: 12px; font-weight: 500; font-style: italic; }
main :deep(.rs-when) { grid-area: 2 / 2; }
main :deep(.rs-item:not(:has(.rs-sub)) b) { grid-column: 1; }
main :deep(.rs-item:not(:has(.rs-sub)) .rs-when) { grid-area: 1 / 2; }
main :deep(.rs-item ul), main :deep(.rs-line) { grid-column: 1 / -1; color: #45494c; }
main :deep(.rs-item ul) { list-style: none; padding: 0; }
main :deep(.rs-item li) { margin-bottom: 1px; }
main :deep(.rs-summary p) { font-family: 'Lato', 'Noto Sans Khmer', sans-serif; line-height: 1.4; }

.refs { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 24px; }
.ref { min-width: 0; break-inside: avoid; overflow-wrap: anywhere; }
.ref b { font-size: 15.5px; font-weight: 700; }
.reach { font-size: 11px; line-height: 1.6; }
.reach strong { font-size: 10px; font-weight: 700; }

/* A fixed backdrop repeats on every printed page, all the way to the bottom */
@media print {
  .tpl { page: resume-bleed; min-height: 296mm; background: none; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
  .backdrop { position: fixed; }
}
</style>
