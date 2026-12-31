<script setup>
import { computed } from 'vue'
import { lines, range, initials, filled, nameParts } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const name = computed(() => nameParts(props.resume.fullName))
const letters = computed(() => {
  const s = initials(props.resume.fullName)
  return s.length >= 2 ? [s[0], s[1]] : [s[0] || 'C', 'V']
})
const skills = computed(() => filled(props.resume.skills, 'name'))
const langs = computed(() => filled(props.resume.languages, 'name'))
const projects = computed(() => filled(props.resume.projects, 'name'))
const contactItems = computed(() => [
  props.resume.phone && { label: 'P', text: props.resume.phone, as: 'phone' },
  props.resume.email && { label: 'E', text: props.resume.email },
  props.resume.website && { label: 'W', text: props.resume.website, as: 'url' },
  props.resume.address && { label: 'A', text: props.resume.address },
].filter(Boolean))
</script>

<template>
  <div class="tpl">
    <header class="top">
      <div v-if="resume.photo" class="photo-box"><img :src="resume.photo" alt="" /></div>
      <div v-else class="monogram">
        <span>{{ letters[0] }}</span>
        <i />
        <span>{{ letters[1] }}</span>
      </div>
      <div class="title-block">
        <h1>
          <span>{{ name[0] }}</span>
          <span v-if="name[1]">{{ name[1] }}</span>
        </h1>
        <div class="sub-row">
          <span>{{ resume.title }}</span>
          <i />
        </div>
      </div>
    </header>

    <div v-if="contactItems.length" class="strip">
      <template v-for="(c, i) in contactItems" :key="i">
        <span v-if="i" class="sep">||</span>
        <span>{{ c.label }}: <LinkText :text="c.text" :as="c.as" /></span>
      </template>
    </div>

    <div class="body">
      <aside>
        <section v-if="resume.education.length">
          <h3>Education</h3>
          <div v-for="(e, i) in resume.education" :key="i" class="edu">
            <span class="tag">{{ range(e) || '—' }}</span>
            <b>{{ e.degree }}</b>
            <div class="muted">{{ e.school }}</div>
            <div v-if="e.details" class="muted"><LinkText :text="e.details" /></div>
          </div>
        </section>

        <section v-if="skills.length">
          <h3>Skills</h3>
          <div v-for="(s, i) in skills" :key="i" class="skill">
            <span>{{ s.name }}</span>
            <div class="track"><i :style="{ width: ((s.rating || 4) * 20) + '%' }" /></div>
          </div>
        </section>

        <section v-if="langs.length">
          <h3>Language</h3>
          <ul class="langs">
            <li v-for="(l, i) in langs" :key="i">
              <span>• {{ l.name }}<template v-if="l.level"> ({{ l.level }})</template></span>
              <b>{{ (l.rating || 3) * 20 }}%</b>
            </li>
          </ul>
        </section>
      </aside>

      <main>
        <section v-if="resume.summary" class="about">
          <h3>About Me</h3>
          <p><LinkText :text="resume.summary" /></p>
        </section>

        <section v-if="resume.experience.length">
          <h3>Work Experience</h3>
          <div v-for="(e, i) in resume.experience" :key="i" class="exp">
            <span class="tag">{{ range(e) || '—' }}</span>
            <b>{{ e.role }}</b>
            <div class="co">{{ e.company }}</div>
            <ul v-if="lines(e.details).length" class="bullets">
              <li v-for="(l, j) in lines(e.details)" :key="j"><LinkText :text="l" /></li>
            </ul>
          </div>
        </section>
        <section v-if="projects.length">
          <h3>Personal Projects</h3>
          <div v-for="(p, i) in projects" :key="i" class="exp">
            <span class="tag">{{ p.status || 'Project' }}</span>
            <b>{{ p.name }}</b>
            <div v-if="p.tech || p.link" class="co"><LinkText :text="[p.tech, { text: p.link, as: 'url' }]" /></div>
            <ul v-if="lines(p.details).length" class="bullets">
              <li v-for="(l, j) in lines(p.details)" :key="j"><LinkText :text="l" /></li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped>
.tpl {
  min-height: 297mm;
  background: #fff;
  color: #363945;
  font-family: 'Open Sans', 'Noto Sans Khmer', sans-serif;
  font-size: 11px;
  line-height: 1.55;
  display: flex;
  flex-direction: column;
}
.top {
  background: #444755;
  color: #fff;
  padding: 36px 40px;
  display: flex;
  align-items: center;
  gap: 32px;
}
.monogram {
  width: 78px;
  height: 92px;
  border: 2px solid #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-family: 'Raleway', sans-serif;
  font-size: 24px;
  font-weight: 600;
  flex-shrink: 0;
}
.monogram i { width: 40px; height: 1px; background: rgba(255,255,255,.7); }
.photo-box {
  width: 82px;
  height: 92px;
  border: 2px solid #fff;
  overflow: hidden;
  flex-shrink: 0;
}
.photo-box img { width: 100%; height: 100%; object-fit: cover; display: block; }
.title-block h1 {
  margin: 0;
  font-family: 'Raleway', 'Noto Sans Khmer', sans-serif;
  font-size: 32px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: 3px;
  text-transform: uppercase;
}
.title-block h1 span { display: block; }
.sub-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 10px;
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #d2d6e0;
}
.sub-row i { flex: 0 0 60px; height: 1px; background: rgba(255,255,255,.5); }

.strip {
  background: #e6e8ec;
  color: #363945;
  padding: 10px 40px;
  font-size: 10px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}
.sep { color: #9aa0ad; }

.body {
  display: grid;
  grid-template-columns: 34% 1fr;
  gap: 36px;
  padding: 32px 40px;
  flex: 1;
}
h3 {
  margin: 0 0 14px;
  font-family: 'Raleway', 'Noto Sans Khmer', sans-serif;
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 2.2px;
  text-transform: uppercase;
  color: #2d303c;
}
aside { display: flex; flex-direction: column; gap: 26px; }
main { display: flex; flex-direction: column; gap: 24px; }

.tag {
  display: inline-block;
  font-size: 9.5px;
  font-weight: 600;
  color: #444755;
  border: 1px solid #9aa0ad;
  padding: 1px 10px 1px 7px;
  border-radius: 2px 10px 10px 2px;
  margin-bottom: 5px;
}
.edu { margin-bottom: 14px; }
.edu:last-child { margin-bottom: 0; }
.edu b { display: block; font-size: 11px; text-transform: uppercase; color: #2d303c; }
.muted { font-size: 10.5px; color: #6c707d; }

.skill { margin-bottom: 10px; }
.skill span { display: block; font-size: 10.5px; color: #444755; margin-bottom: 4px; }
.track { height: 4px; background: #dcdfe4; border-radius: 2px; overflow: hidden; }
.track i { display: block; height: 100%; background: #444755; }

.langs { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 7px; font-size: 10.5px; }
.langs li { display: flex; justify-content: space-between; gap: 8px; color: #444755; }
.langs b { font-weight: 600; color: #2d303c; }

.about { padding-bottom: 18px; border-bottom: 1px solid #e2e4e9; }
.about p { margin: 0; color: #4a4e5a; text-align: justify; }
.exp { padding-bottom: 16px; margin-bottom: 16px; border-bottom: 1px solid #e2e4e9; }
.exp:last-child { border-bottom: none; padding-bottom: 0; margin-bottom: 0; }
.exp b { display: block; font-size: 12px; text-transform: uppercase; color: #2d303c; letter-spacing: .5px; }
.exp .co { font-size: 10.5px; color: #787d8a; margin-bottom: 6px; }
.bullets { margin: 0; padding-left: 16px; color: #4a4e5a; }

@media print { .tpl { min-height: auto; } }
</style>
