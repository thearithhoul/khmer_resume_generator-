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
      <div class="strip"><div class="photo"><img v-if="resume.photo" :src="resume.photo" alt="" /><span v-else>{{ initials(resume.fullName) || 'CV' }}</span></div></div>
      <div class="who">
        <h1><span>{{ name[0] }}</span> <span v-if="name[1]" class="last">{{ name[1] }}</span></h1>
        <p class="role">{{ resume.title }}</p>
      </div>
    </header>
    <div class="cols">
      <main><ResumeSections :resume="resume" :show="['summary', 'experience', 'projects', 'awards']" /></main>
      <aside>
        <section v-if="contact.length" class="reach">
          <h3>Contact</h3>
          <ul class="contact"><li v-for="c in contact" :key="c.icon"><Icon :name="c.icon" size="12" /><span><LinkText :text="c.text" :as="c.as" /></span></li></ul>
        </section>
        <ResumeSections :resume="resume" :show="['education', 'skills', 'languages', 'references', 'interests']" />
      </aside>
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
  padding: 0 46px 34px;
}
p { margin: 0; }
.contact { list-style: none; margin: 0; padding: 0; }
.contact li { display: flex; align-items: center; gap: 7px; overflow-wrap: anywhere; }
.photo { overflow: hidden; display: grid; place-items: center; flex-shrink: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
header { display: flex; gap: 24px; margin-bottom: 34px; }
.strip { display: flex; align-items: flex-end; width: 116px; height: 224px; background: #eeb043; }
.photo { width: 116px; height: 128px; color: #22252a; font: 500 44px 'Oswald', sans-serif; }
.who { align-self: flex-end; min-width: 0; }
h1 { margin: 0; font-family: 'Oswald', 'Noto Sans Khmer', sans-serif; font-weight: 500; line-height: 1.2; text-transform: uppercase; }
h1 span { display: block; font-size: 27px; }
h1 .last { font-size: 72px; letter-spacing: 0.03em; }
.role { font-size: 15px; }
.cols { display: grid; grid-template-columns: 1fr 204px; gap: 40px; }
.contact li { margin-bottom: 5px; }
.contact :deep(svg) { color: #b87a10; }
.reach { margin-bottom: 22px; }
.reach h3, .tpl :deep(h3) { margin: 0 0 7px; font-family: 'Oswald', 'Noto Sans Khmer', sans-serif; font-size: 17px; font-weight: 500; line-height: 1.4; }
.tpl :deep(.rs) { margin-bottom: 22px; }
main :deep(.rs-experience .rs-body) { padding-left: 16px; border-left: 2px solid #eeb043; }

@media print { .tpl { page: resume-bleed; min-height: 296mm; } }
</style>
