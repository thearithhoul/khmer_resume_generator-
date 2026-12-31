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
    <main>
      <header>
        <div v-if="resume.photo" class="photo"><img :src="resume.photo" alt="" /></div>
        <div>
          <h1>{{ resume.fullName }}</h1>
          <p class="role">{{ resume.title }}</p>
        </div>
      </header>
      <ResumeSections :resume="resume" :show="['summary', 'experience', 'projects', 'awards']" />
    </main>
    <aside>
      <section v-if="contact.length" class="reach">
        <h3>Contact</h3>
        <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
      </section>
      <ResumeSections :resume="resume" :show="['skills', 'education', 'languages', 'references', 'interests']" />
    </aside>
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
  display: grid;
  grid-template-columns: 1fr 31%;
}
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 7px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
main { padding: 58px 36px 34px 44px; }
aside { padding: 58px 28px 34px; background: #e9ebec; }
header { isolation: isolate; display: flex; align-items: center; gap: 20px; min-height: 118px; margin-bottom: 34px; }
/* Sits behind the end of the name, however long it is */
h1::before { content: ''; position: absolute; z-index: -1; right: -62px; top: 50%; translate: 0 -50%; width: 154px; height: 154px; border-radius: 50%; background: #f6cf4f; }
.photo { width: 104px; height: 118px; }
h1 { position: relative; width: fit-content; margin: 0; font-family: 'Playfair Display', 'Noto Sans Khmer', serif; font-size: 42px; font-weight: 600; line-height: 1.15; }
.role { margin-top: 4px; font-size: 15px; }
.contact li { margin-bottom: 5px; }
.reach { margin-bottom: 22px; }
.reach h3, .tpl :deep(h3) { margin: 0 0 7px; font-family: 'Playfair Display', 'Noto Sans Khmer', serif; font-size: 17px; font-weight: 600; }
.tpl :deep(.rs) { margin-bottom: 22px; }
.tpl :deep(.rs-sub), .tpl :deep(.rs-when) { color: #5a6067; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; } }
</style>
