<script setup>
import { computed } from 'vue'
import Icon from '../Icon.vue'
import { lines, range, initials, filled, nameParts } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const name = computed(() => nameParts(props.resume.fullName))
const skills = computed(() => filled(props.resume.skills, 'name'))
const projects = computed(() => filled(props.resume.projects, 'name'))
const refs = computed(() => filled(props.resume.references, 'name'))
</script>

<template>
  <div class="tpl">
    <aside>
      <div class="corner"></div>
      <div class="photo-wrap">
        <img v-if="resume.photo" :src="resume.photo" alt="" />
        <div v-else class="placeholder">{{ initials(resume.fullName) || 'CV' }}</div>
      </div>

      <header class="id">
        <h1>
          <span>{{ name[0] }}</span>
          <span v-if="name[1]">{{ name[1] }}</span>
        </h1>
        <p>{{ resume.title }}</p>
      </header>

      <section v-if="resume.phone || resume.email || resume.address || resume.website">
        <h3><Icon name="phone" size="16" /><span>Contact</span></h3>
        <ul class="contact">
          <li v-if="resume.phone"><Icon name="phone" size="14" /><span><LinkText :text="resume.phone" as="phone" /></span></li>
          <li v-if="resume.email"><Icon name="mail" size="14" /><span><LinkText :text="resume.email" /></span></li>
          <li v-if="resume.address"><Icon name="pin" size="14" /><span>{{ resume.address }}</span></li>
          <li v-if="resume.website"><Icon name="globe" size="14" /><span><LinkText :text="resume.website" as="url" /></span></li>
        </ul>
      </section>

      <section v-if="resume.summary">
        <h3><Icon name="user" size="16" /><span>About Me</span></h3>
        <p class="summary"><LinkText :text="resume.summary" /></p>
      </section>

      <section v-if="skills.length">
        <h3><Icon name="star" size="16" /><span>Skills</span></h3>
        <ul class="skills">
          <li v-for="(s, i) in skills" :key="i">{{ s.name }}</li>
        </ul>
      </section>
    </aside>

    <main>
      <section v-if="resume.education.length">
        <h3><Icon name="school" size="17" /><span>Education</span></h3>
        <div class="timeline">
          <div v-for="(e, i) in resume.education" :key="i" class="t-item">
            <div class="row">
              <b>{{ e.degree }}</b>
              <span class="dates">{{ range(e) }}</span>
            </div>
            <div class="org">{{ e.school }}</div>
            <p v-if="e.details"><LinkText :text="e.details" /></p>
          </div>
        </div>
      </section>

      <section v-if="resume.experience.length">
        <h3><Icon name="work" size="17" /><span>Experience</span></h3>
        <div class="timeline">
          <div v-for="(e, i) in resume.experience" :key="i" class="t-item">
            <div class="row">
              <b>{{ e.role }}</b>
              <span class="dates">{{ range(e) }}</span>
            </div>
            <div class="org">{{ e.company }}</div>
            <ul v-if="lines(e.details).length" class="bullets">
              <li v-for="(l, j) in lines(e.details)" :key="j"><LinkText :text="l" /></li>
            </ul>
          </div>
        </div>
      </section>

      <section v-if="projects.length">
        <h3><Icon name="code" size="17" /><span>Personal Projects</span></h3>
        <div class="timeline">
          <div v-for="(p, i) in projects" :key="i" class="t-item">
            <div class="row">
              <b>{{ p.name }}</b>
              <span class="dates">{{ p.status }}</span>
            </div>
            <div v-if="p.tech || p.link" class="org"><LinkText :text="[p.tech, { text: p.link, as: 'url' }]" /></div>
            <ul v-if="lines(p.details).length" class="bullets">
              <li v-for="(l, j) in lines(p.details)" :key="j"><LinkText :text="l" /></li>
            </ul>
          </div>
        </div>
      </section>

      <section v-if="refs.length">
        <h3><Icon name="people" size="17" /><span>References</span></h3>
        <div class="refs">
          <div v-for="(ref, i) in refs" :key="i" class="ref">
            <b>{{ ref.name }}</b>
            <div class="pos">{{ [ref.company, ref.position].filter(Boolean).join(' / ') }}</div>
            <div v-if="ref.phone"><strong>Phone:</strong> <LinkText :text="ref.phone" as="phone" /></div>
            <div v-if="ref.email"><strong>Email:</strong> <LinkText :text="ref.email" /></div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.tpl {
  display: grid;
  grid-template-columns: 38% 1fr;
  min-height: 297mm;
  background: #fff;
  color: #4a4d52;
  font-family: 'Montserrat', 'Noto Sans Khmer', sans-serif;
  font-size: 11.5px;
  line-height: 1.55;
}
aside {
  position: relative;
  background: #f4f5f6;
  padding: 36px 26px 28px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  overflow: hidden;
}
.corner {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 220px;
  background: #575a61;
  clip-path: polygon(0 0, 100% 0, 0 100%);
}
.photo-wrap {
  position: relative;
  z-index: 1;
  width: 152px;
  height: 152px;
  margin: 4px auto 0;
  border-radius: 50%;
  border: 7px solid #fff;
  overflow: hidden;
  background: #dfe3e8;
  box-shadow: 0 4px 14px rgba(0,0,0,.08);
}
.photo-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
.placeholder {
  width: 100%; height: 100%;
  display: grid; place-items: center;
  font-size: 40px; font-weight: 700; color: #575a61;
}
.id { text-align: center; margin-top: -6px; }
.id h1 {
  margin: 0;
  font-size: 30px;
  font-weight: 600;
  line-height: 1.12;
  color: #111;
}
.id h1 span { display: block; }
.id p { margin: 8px 0 0; font-size: 13px; color: #666; }

h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  color: #555960;
  margin: 0 0 12px;
  padding-bottom: 8px;
  border-bottom: 1.5px solid #6c8db5;
}
.contact { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 9px; font-size: 11px; }
.contact li { display: flex; align-items: center; gap: 10px; word-break: break-word; color: #444; }
.summary { margin: 0; font-size: 11px; color: #555; text-align: justify; }
.skills { padding-left: 16px; margin: 0; display: flex; flex-direction: column; gap: 7px; font-size: 11.5px; color: #444; }

main {
  padding: 44px 34px 32px;
  display: flex;
  flex-direction: column;
  gap: 26px;
}
.timeline {
  position: relative;
  padding-left: 18px;
  border-left: 1.5px solid #8fa8c8;
  margin-left: 4px;
}
.t-item { position: relative; margin-bottom: 16px; }
.t-item:last-child { margin-bottom: 0; }
.t-item::before {
  content: '';
  position: absolute;
  left: -23.5px;
  top: 4px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #6c8db5;
}
.t-item .row { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
.t-item b { font-size: 12.5px; color: #333; font-weight: 600; }
.dates { font-size: 10.5px; color: #777; white-space: nowrap; }
.org { font-style: italic; font-size: 11.5px; color: #666; margin-bottom: 4px; }
.t-item p { margin: 0; font-size: 11px; color: #555; }
.bullets { margin: 4px 0 0; padding-left: 15px; font-size: 11px; color: #555; }

.refs { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.ref { font-size: 10.5px; line-height: 1.5; }
.ref b { display: block; font-size: 13px; color: #444; }
.ref .pos { font-size: 11.5px; color: #666; margin-bottom: 6px; }
.ref strong { color: #333; }

@media print { .tpl { min-height: auto; } }
</style>
