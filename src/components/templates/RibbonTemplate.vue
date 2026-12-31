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
      <section v-if="contact.length" class="reach">
        <h3>Contact</h3>
        <ul class="contact"><li v-for="c in contact" :key="c.icon"><i><Icon :name="c.icon" size="12" /></i><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
      </section>
      <ResumeSections :resume="resume" :show="['references', 'languages', 'skills', 'interests']" bullets />
    </aside>
    <main>
      <div class="rings"><i v-for="n in 4" :key="n" /></div>
      <header class="ribbon">
        <h1>{{ resume.fullName }}</h1>
        <p class="role">{{ resume.title }}</p>
      </header>
      <ResumeSections :resume="resume" :show="['summary', 'education', 'experience', 'projects', 'awards']" :titles="{ summary: 'Profile' }" icons />
    </main>
  </div>
</template>

<style scoped>
.tpl {
  --navy: #20364f;
  --blue: #2f5174;
  --fold: 24px; /* how far the ribbons wrap over the sidebar */
  position: relative;
  isolation: isolate;
  min-height: 297mm;
  color: #2b3440;
  font-family: 'Poppins', 'Noto Sans Khmer', sans-serif;
  font-size: 12px;
  line-height: 1.5;
  display: grid;
  grid-template-columns: 300px 1fr;
  padding: 26px 28px;
}
p { margin: 0; }

/* Page background and navy column */
.backdrop { position: absolute; z-index: -1; inset: 0; background: linear-gradient(125deg, #f7f7f8 0 38%, #ececee 52%, #f8f8f9 66%, #efeff1); }
.backdrop i { position: absolute; left: 28px; top: 26px; bottom: 26px; width: 300px; background: var(--navy); }

aside { color: #e8edf3; padding: 36px 40px 26px 26px; }
main { min-width: 0; }

.photo { width: 196px; height: 196px; margin: 0 auto 28px; border: 5px solid #fff; border-radius: 50%; overflow: hidden; display: grid; place-items: center; background: var(--blue); color: #fff; font-size: 56px; font-weight: 600; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }

/* Sidebar: outlined pill headings */
aside h3, aside :deep(h3) { margin: 0 0 11px; padding: 4px 12px; border: 1.5px solid #fff; border-radius: 99px; color: #fff; font-size: 16px; font-weight: 600; text-align: center; }
.reach, aside :deep(.rs) { margin-bottom: 22px; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 9px; overflow-wrap: anywhere; }
.contact li + li { margin-top: 7px; }
.contact span { min-width: 0; }
.contact i { display: grid; place-items: center; flex-shrink: 0; width: 20px; height: 20px; border-radius: 50%; background: #fff; color: var(--navy); }
aside :deep(b), aside :deep(.rs-bullets) { color: #fff; font-weight: 600; }

/* Main column: ribbons that fold around the sidebar edge */
.rings { display: flex; justify-content: flex-end; gap: 12px; height: 46px; padding: 6px 6px 0 0; }
.rings i { width: 14px; height: 14px; border: 3px solid var(--navy); border-radius: 50%; }
.ribbon, main :deep(h3) { position: relative; margin-left: calc(var(--fold) * -1); background: var(--blue); color: #fff; }
.ribbon::after, main :deep(h3)::after { content: ''; position: absolute; left: 0; top: 100%; width: var(--fold); height: 20px; background: #0a121c; clip-path: polygon(0 0, 100% 0, 100% 100%); }
.ribbon { margin-bottom: 26px; padding: 26px 24px 28px 36px; }
h1 { margin: 0; font-size: 36px; font-weight: 700; line-height: 1.25; overflow-wrap: anywhere; }
.role { margin-top: 4px; font-size: 17px; line-height: 1.4; }
main :deep(.rs) { margin-bottom: 18px; }
main :deep(h3) { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; padding: 6px 24px 6px 36px; font-size: 17px; font-weight: 600; }
main :deep(.rs-body) { padding: 0 14px 0 32px; }
main :deep(b) { color: var(--navy); font-weight: 700; }
main :deep(.rs-when) { color: #56616e; }

/* Repeat the outer margin on every printed page. A fixed backdrop repeats too, all the way to the bottom. */
@media print {
  .tpl { page: resume-bleed; min-height: 296mm; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
  .backdrop { position: fixed; }
}
</style>
