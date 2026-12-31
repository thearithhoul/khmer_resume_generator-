<script setup>
import { computed } from 'vue'
import Icon from '../Icon.vue'
import { lines, range, initials, commaList, filled } from './shared'
import LinkText from './LinkText.vue'

const props = defineProps({ resume: Object })
const skills = computed(() => filled(props.resume.skills, 'name'))
const langs = computed(() => filled(props.resume.languages, 'name'))
const awards = computed(() => filled(props.resume.awards, 'title'))
const projects = computed(() => filled(props.resume.projects, 'name'))
const refs = computed(() => filled(props.resume.references, 'name'))
const hobbies = computed(() => commaList(props.resume.hobbies))
</script>

<template>
  <div class="tpl">
    <header class="banner">
      <div class="banner-text">
        <h1>{{ resume.fullName }}</h1>
        <p>{{ resume.title }}</p>
      </div>
    </header>
    <div class="stripe"></div>

    <div class="photo-ring">
      <img v-if="resume.photo" :src="resume.photo" alt="" />
      <div v-else class="placeholder">{{ initials(resume.fullName) || 'CV' }}</div>
    </div>

    <div class="body">
      <aside>
        <section v-if="resume.address || resume.phone || resume.email || resume.website">
          <h3>Contacts</h3>
          <p v-if="resume.address">{{ resume.address }}</p>
          <p v-if="resume.phone"><b>Phone:</b> <LinkText :text="resume.phone" as="phone" /></p>
          <p v-if="resume.email"><b>Mail:</b> <LinkText :text="resume.email" /></p>
          <p v-if="resume.website"><b>Web:</b> <LinkText :text="resume.website" as="url" /></p>
        </section>

        <section v-if="langs.length">
          <h3>Languages</h3>
          <div v-for="(l, i) in langs" :key="i" class="meter">
            <span>{{ l.name }}</span>
            <div class="dots"><i v-for="n in 5" :key="n" :class="{ on: n <= (l.rating || 3) }" /></div>
          </div>
        </section>

        <section v-if="skills.length">
          <h3>Skills</h3>
          <div v-for="(s, i) in skills" :key="i" class="meter">
            <span>{{ s.name }}</span>
            <div class="dots"><i v-for="n in 5" :key="n" :class="{ on: n <= (s.rating || 4) }" /></div>
          </div>
        </section>

        <section v-if="refs.length">
          <h3>Reference</h3>
          <div v-for="(ref, i) in refs" :key="i" class="ref">
            <b>{{ ref.name }}</b>
            <div v-if="ref.position">{{ ref.position }}</div>
            <div v-if="ref.company" class="co">{{ ref.company }}</div>
            <div v-if="ref.email">Mail: <LinkText :text="ref.email" /></div>
            <div v-if="ref.phone">Phone: <LinkText :text="ref.phone" as="phone" /></div>
          </div>
        </section>

        <section v-if="hobbies.length">
          <h3>Hobbies</h3>
          <div class="hobby-list">
            <span v-for="h in hobbies" :key="h" class="hobby-chip">{{ h }}</span>
          </div>
        </section>
      </aside>

      <main>
        <section v-if="resume.summary">
          <div class="pill"><Icon name="user" size="15" /><span>Profile</span></div>
          <p class="summary"><LinkText :text="resume.summary" /></p>
        </section>

        <section v-if="resume.education.length">
          <div class="pill"><Icon name="school" size="15" /><span>Education</span></div>
          <div v-for="(e, i) in resume.education" :key="i" class="entry">
            <div class="ribbon">{{ range(e) || '—' }}</div>
            <div class="content">
              <b>{{ e.degree }}</b>
              <div class="sub">{{ e.school }}</div>
              <p v-if="e.details"><LinkText :text="e.details" /></p>
            </div>
          </div>
        </section>

        <section v-if="resume.experience.length">
          <div class="pill"><Icon name="work" size="15" /><span>Employment History</span></div>
          <div v-for="(e, i) in resume.experience" :key="i" class="entry">
            <div class="ribbon">{{ range(e) || '—' }}</div>
            <div class="content">
              <b class="upper">{{ e.role }}</b>
              <div class="sub">{{ e.company }}</div>
              <ul v-if="lines(e.details).length" class="bullets">
                <li v-for="(l, j) in lines(e.details)" :key="j"><LinkText :text="l" /></li>
              </ul>
            </div>
          </div>
        </section>

        <section v-if="projects.length">
          <div class="pill"><Icon name="code" size="15" /><span>Personal Projects</span></div>
          <div v-for="(p, i) in projects" :key="i" class="entry">
            <div class="ribbon">{{ p.status || 'Project' }}</div>
            <div class="content">
              <b class="upper">{{ p.name }}</b>
              <div v-if="p.tech || p.link" class="sub"><LinkText :text="[p.tech, { text: p.link, as: 'url' }]" /></div>
              <ul v-if="lines(p.details).length" class="bullets">
                <li v-for="(l, j) in lines(p.details)" :key="j"><LinkText :text="l" /></li>
              </ul>
            </div>
          </div>
        </section>

        <section v-if="awards.length">
          <div class="pill"><Icon name="award" size="15" /><span>Awards</span></div>
          <div v-for="(a, i) in awards" :key="i" class="entry">
            <div class="ribbon">{{ a.year || '—' }}</div>
            <div class="content">
              <b>{{ a.title }}</b>
              <p v-if="a.details"><LinkText :text="a.details" /></p>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped>
.tpl {
  position: relative;
  min-height: 297mm;
  background: #eaeded;
  color: #1f2d38;
  font-family: 'Open Sans', 'Noto Sans Khmer', sans-serif;
  font-size: 11.5px;
  line-height: 1.5;
  display: flex;
  flex-direction: column;
}
.banner {
  background: #083349;
  color: #fff;
  padding: 32px 32px 26px 34%;
  text-align: center;
}
.banner h1 {
  margin: 0;
  font-family: 'Raleway', 'Noto Sans Khmer', sans-serif;
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 3.5px;
  text-transform: uppercase;
}
.banner p {
  margin: 6px 0 0;
  font-size: 11.5px;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: #bcd3df;
}
.stripe {
  height: 10px;
  background: #fff;
  border-top: 3px solid #fff;
  border-bottom: 3px solid #083349;
}
.photo-ring {
  position: absolute;
  top: 42px;
  left: calc(16.5% - 64px);
  width: 128px;
  height: 128px;
  border-radius: 50%;
  background: #083349;
  border: 4px solid #fff;
  box-shadow: 0 0 0 3px #083349, 0 0 0 6px #fff;
  overflow: hidden;
  z-index: 2;
}
.photo-ring img { width: 100%; height: 100%; object-fit: cover; display: block; }
.placeholder {
  width: 100%; height: 100%;
  display: grid; place-items: center;
  color: #fff; font-family: 'Raleway', sans-serif; font-size: 34px; font-weight: 700;
}

.body {
  display: grid;
  grid-template-columns: 33% 1fr;
  flex: 1;
}
aside {
  background: #083349;
  color: #dbe8ef;
  padding: 76px 22px 28px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
aside h3 {
  margin: 0 0 10px;
  font-family: 'Raleway', 'Noto Sans Khmer', sans-serif;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #fff;
}
aside p { margin: 0 0 4px; font-size: 11px; word-break: break-word; }
.meter {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  font-size: 11px;
}
.dots { display: flex; gap: 5px; flex-shrink: 0; }
.dots i { width: 7px; height: 7px; border-radius: 50%; background: rgba(255,255,255,.25); }
.dots i.on { background: #fff; }
.ref { margin-bottom: 10px; font-size: 11px; line-height: 1.45; }
.ref b { display: block; color: #fff; font-size: 12px; }
.ref .co { font-style: italic; color: #9ec0d1; margin: 2px 0; }
.hobby-list { display: flex; flex-wrap: wrap; gap: 6px; }
.hobby-chip {
  font-size: 10.5px;
  background: rgba(255,255,255,.14);
  color: #fff;
  padding: 3px 9px;
  border-radius: 999px;
}

main {
  padding: 24px 30px 28px 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #083349;
  color: #fff;
  padding: 6px 28px 6px 26px;
  border-radius: 0 999px 999px 0;
  font-family: 'Raleway', 'Noto Sans Khmer', sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  min-width: 72%;
  margin-bottom: 12px;
}
.summary { margin: 0 0 0 26px; font-size: 11.5px; color: #2b3a46; }
.entry {
  display: grid;
  grid-template-columns: 92px 1fr;
  gap: 14px;
  margin: 0 0 12px 26px;
  align-items: start;
}
.entry:last-child { margin-bottom: 0; }
.ribbon {
  background: #083349;
  color: #fff;
  font-size: 10px;
  font-weight: 600;
  padding: 4px 12px 4px 8px;
  text-align: center;
  clip-path: polygon(0 0, calc(100% - 9px) 0, 100% 50%, calc(100% - 9px) 100%, 0 100%);
}
.content b { display: block; font-size: 12px; color: #102a38; }
.content b.upper { text-transform: uppercase; }
.content .sub { font-size: 11px; color: #4e6371; font-weight: 600; }
.content p { margin: 3px 0 0; font-size: 11px; color: #364754; }
.bullets { margin: 4px 0 0; padding-left: 16px; font-size: 11px; color: #364754; }

@media print { .tpl { min-height: auto; } }
</style>
