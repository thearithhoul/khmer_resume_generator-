<script setup>
import { computed } from 'vue'
import Icon from '../Icon.vue'
import { lines, range, initials, commaList, filled, nameParts } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const name = computed(() => nameParts(props.resume.fullName))
const skills = computed(() => filled(props.resume.skills, 'name'))
const langs = computed(() => filled(props.resume.languages, 'name'))
const projects = computed(() => filled(props.resume.projects, 'name'))
const hobbies = computed(() => commaList(props.resume.hobbies))
</script>

<template>
  <div class="tpl">
    <aside class="frame">
      <div class="photo-wrap">
        <img v-if="resume.photo" :src="resume.photo" alt="" class="photo" />
        <div v-else class="photo placeholder">{{ initials(resume.fullName) || 'CV' }}</div>
      </div>

      <section v-if="resume.summary">
        <h3>About Me</h3>
        <p class="summary"><LinkText :text="resume.summary" /></p>
      </section>

      <section v-if="resume.phone || resume.email || resume.address || resume.website">
        <h3>Contact</h3>
        <ul class="contact">
          <li v-if="resume.phone"><span class="badge"><Icon name="phone" size="12" /></span><span><LinkText :text="resume.phone" as="phone" /></span></li>
          <li v-if="resume.email"><span class="badge"><Icon name="mail" size="12" /></span><span><LinkText :text="resume.email" /></span></li>
          <li v-if="resume.address"><span class="badge"><Icon name="pin" size="12" /></span><span>{{ resume.address }}</span></li>
          <li v-if="resume.website"><span class="badge"><Icon name="globe" size="12" /></span><span><LinkText :text="resume.website" as="url" /></span></li>
        </ul>
      </section>

      <section v-if="hobbies.length">
        <h3>More Info</h3>
        <ul class="dashes">
          <li v-for="h in hobbies" :key="h">- {{ h }}</li>
        </ul>
      </section>
    </aside>

    <main>
      <header>
        <h1>
          <span>{{ name[0] }}</span>
          <span v-if="name[1]">{{ name[1] }}</span>
        </h1>
        <p class="role">{{ resume.title }}</p>
      </header>

      <section v-if="resume.experience.length">
        <h3>Work Experience</h3>
        <div v-for="(e, i) in resume.experience" :key="i" class="item">
          <div class="item-title">{{ e.role }}</div>
          <div class="item-sub">{{ [e.company, range(e)].filter(Boolean).join(' | ') }}</div>
          <ul v-if="lines(e.details).length" class="dashes">
            <li v-for="(l, j) in lines(e.details)" :key="j">- <LinkText :text="l" /></li>
          </ul>
        </div>
      </section>

      <section v-if="projects.length">
        <h3>Personal Projects</h3>
        <div v-for="(p, i) in projects" :key="i" class="item">
          <div class="item-title">{{ p.name }}</div>
          <div v-if="p.tech || p.status || p.link" class="item-sub"><LinkText :text="[p.tech, p.status, { text: p.link, as: 'url' }]" sep=" | " /></div>
          <ul v-if="lines(p.details).length" class="dashes">
            <li v-for="(l, j) in lines(p.details)" :key="j">- <LinkText :text="l" /></li>
          </ul>
        </div>
      </section>

      <section v-if="resume.education.length">
        <h3>Education</h3>
        <div v-for="(e, i) in resume.education" :key="i" class="item">
          <div class="item-title">{{ e.school }}</div>
          <div class="item-sub">{{ [e.degree, range(e)].filter(Boolean).join(' | ') }}</div>
          <p v-if="e.details" class="edu-det"><LinkText :text="e.details" /></p>
        </div>
      </section>

      <div class="bottom-grid" v-if="skills.length || langs.length">
        <section v-if="skills.length">
          <h3>Skills</h3>
          <ul class="plain">
            <li v-for="(s, i) in skills" :key="i">{{ s.name }}</li>
          </ul>
        </section>
        <section v-if="langs.length">
          <h3>Languages</h3>
          <div v-for="(l, i) in langs" :key="i" class="lang">
            <b>{{ l.name }}<span v-if="l.level">:</span></b>
            <div v-if="l.level">{{ l.level }}</div>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped>
.tpl {
  display: grid;
  grid-template-columns: 37% 1fr;
  gap: 34px;
  min-height: 297mm;
  padding: 26px 36px 26px 26px;
  background: #fff;
  color: #1a1a1a;
  font-family: 'Montserrat', 'Noto Sans Khmer', sans-serif;
  font-size: 12px;
  line-height: 1.55;
}
.frame {
  border: 2.5px solid #111;
  padding: 26px 22px 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.photo-wrap {
  margin: 0 -38px 6px 4px;
}
.photo {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  display: block;
  background: #e9ecef;
}
.placeholder {
  display: grid;
  place-items: center;
  font-family: 'Italiana', 'Noto Sans Khmer', serif;
  font-size: 46px;
  color: #444;
  background: #eceef0;
}
h3 {
  font-family: 'DM Serif Display', 'Noto Sans Khmer', serif;
  font-size: 18px;
  font-weight: 400;
  margin: 0 0 10px;
  color: #111;
  letter-spacing: .2px;
}
.summary { margin: 0; font-size: 11.5px; color: #333; }
.contact { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 11px; font-size: 11px; }
.contact li { display: flex; align-items: center; gap: 10px; word-break: break-word; }
.badge {
  width: 24px; height: 24px; border-radius: 50%;
  background: #111; color: #fff;
  display: grid; place-items: center; flex-shrink: 0;
}
.dashes, .plain { list-style: none; padding: 0; margin: 0; }
.dashes li { margin-bottom: 3px; font-size: 11.5px; color: #2b2b2b; }
.plain li { margin-bottom: 5px; font-size: 11.5px; color: #2b2b2b; }

main { padding-top: 14px; display: flex; flex-direction: column; gap: 24px; }
header { margin-bottom: 6px; }
header h1 {
  font-family: 'Italiana', 'Noto Sans Khmer', serif;
  font-size: 52px;
  font-weight: 400;
  line-height: 1.04;
  margin: 0;
  color: #111;
}
header h1 span { display: block; }
.role {
  margin: 12px 0 0;
  font-size: 12px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #333;
}
.item { margin-bottom: 14px; }
.item:last-child { margin-bottom: 0; }
.item-title { font-weight: 700; font-size: 12px; color: #111; }
.item-sub { font-size: 11.5px; color: #333; margin-bottom: 5px; }
.edu-det { margin: 2px 0 0; font-size: 11px; color: #555; }
.bottom-grid { display: grid; grid-template-columns: 1.15fr 1fr; gap: 24px; margin-top: 4px; }
.lang { margin-bottom: 10px; font-size: 11.5px; }
.lang b { color: #111; }

@media print { .tpl { min-height: auto; } }
</style>
