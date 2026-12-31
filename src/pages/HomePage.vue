<script setup>
import { sample, startDraft } from '../store'
import { templateCount } from '../templates'
import { vReveal } from '../motion'
import LiveDemo from '../components/LiveDemo.vue'
import TemplateSlideshow from '../components/TemplateSlideshow.vue'
import BeforeAfter from '../components/BeforeAfter.vue'

const resume = sample()
const features = [
  { title: 'Khmer and English', text: 'Write in either language, or mix both on one page. Khmer script stays sharp in the PDF.' },
  { title: 'Real A4 preview', text: 'The page you edit is the page you print. Every change appears as you type.' },
  { title: 'Switch any time', text: 'Change template in one click. Your details move across, so you never retype them.' },
  { title: 'Every version kept', text: 'Resumes save as you work. Duplicate one and adjust it for each job you apply for.' },
]
</script>

<template>
  <div class="home">
    <section class="hero">
      <LiveDemo @use="startDraft">
        <div class="hero-copy">
          <p class="khmer" lang="km">បង្កើតប្រវត្តិរូបសង្ខេប</p>
          <h1>Your resume, in Khmer or English.</h1>
          <p class="lead">Pick one of {{ templateCount }} designs, fill in your details, and save a print-ready A4 PDF. It’s free.</p>
          <div class="cta">
            <a href="#/dashboard/new" class="btn primary">Create my resume</a>
            <a href="#/dashboard" class="btn plain">My resumes</a>
          </div>
        </div>
      </LiveDemo>
    </section>

    <section class="section compare">
      <div v-reveal class="compare-copy">
        <h2>From plain notes to a finished page</h2>
        <p>Both sides hold the same details. Drag the handle to see what a template does with them.</p>
        <button type="button" class="btn primary" @click="startDraft('Corporate', sample())">Use this template</button>
      </div>
      <BeforeAfter v-reveal="100" :resume="resume" template="Corporate" />
    </section>

    <section class="section">
      <div v-reveal class="gallery-head">
        <h2>Start from a template</h2>
        <a href="#/dashboard/new">See all {{ templateCount }}</a>
      </div>
      <TemplateSlideshow v-reveal="80" :resume="resume" @pick="name => startDraft(name, sample())" />
    </section>

    <section class="section features">
      <div v-for="(f, i) in features" :key="f.title" v-reveal="i * 70">
        <h3>{{ f.title }}</h3>
        <p>{{ f.text }}</p>
      </div>
    </section>

    <section v-reveal class="closing">
      <h2>Ready when you are</h2>
      <a href="#/dashboard/new" class="btn primary">Create my resume</a>
    </section>

    <footer>
      <span>© {{ new Date().getFullYear() }} Khmer Resume Studio</span>
      <span>Made for Khmer and English</span>
    </footer>
  </div>
</template>

<style scoped>
.home { max-width: 1228px; margin: 0 auto; padding: 0 24px 40px; overflow-x: clip; }

.hero { padding: 48px 0 0; border-bottom: 1px solid var(--border); }
.khmer { margin: 0 0 14px; font-family: 'Moul', 'Noto Sans Khmer', serif; font-size: 21px; line-height: 1.9; color: #e3b45c; }
h1 { margin: 0; font-size: clamp(38px, 5vw, 62px); line-height: 1.04; letter-spacing: -0.035em; text-wrap: balance; }
.lead { margin: 22px 0 0; max-width: 430px; font-size: 17px; line-height: 1.6; color: var(--text-muted); }
.cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
.btn { display: inline-flex; align-items: center; padding: 13px 22px; border-radius: 10px; border: 1px solid transparent; font-size: 15px; font-weight: 600; text-decoration: none; transition: background .15s, border-color .15s, transform .15s; }
.btn:active { transform: scale(.98); }
.btn.primary { background: #575af0; color: #fff; }
.btn.primary:hover { background: #4a4ddb; }
.btn.plain { color: var(--text); border-color: var(--border-strong); }
.btn.plain:hover { background: var(--bg-hover); }
.btn:focus-visible { outline: 3px solid var(--accent-hover); outline-offset: 3px; }

.section { padding: 96px 0 0; }
h2 { margin: 0; font-size: clamp(27px, 3.2vw, 38px); line-height: 1.15; letter-spacing: -0.03em; text-wrap: balance; }

.compare { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 540px); gap: 56px; align-items: center; }
.compare-copy p { margin: 16px 0 26px; max-width: 400px; font-size: 16px; line-height: 1.6; color: var(--text-muted); }

.gallery-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 34px; }
.gallery-head a { font-size: 15px; font-weight: 600; color: var(--text); text-underline-offset: 4px; }

.features { display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; }
.features h3 { margin: 0 0 8px; font-size: 17px; letter-spacing: -0.01em; }
.features p { margin: 0; font-size: 14.5px; line-height: 1.6; color: var(--text-muted); }

.closing { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px; margin-top: 96px; padding: 40px 0; border-top: 1px solid var(--border); }
footer { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; padding-top: 22px; border-top: 1px solid var(--border); font-size: 13px; color: var(--text-muted); }

/* Scroll reveal (class added by v-reveal) */
.reveal { opacity: 0; transform: translateY(26px); transition: opacity .7s, transform .7s cubic-bezier(.2, .8, .2, 1); }
.reveal.in { opacity: 1; transform: none; }

@media (prefers-reduced-motion: no-preference) {
  .hero-copy > * { animation: rise .7s cubic-bezier(.2, .8, .2, 1) backwards; }
  .hero-copy > :nth-child(2) { animation-delay: .08s; }
  .hero-copy > :nth-child(3) { animation-delay: .16s; }
  .hero-copy > :nth-child(4) { animation-delay: .24s; }
  .hero :deep(.fields), .hero :deep(.bar), .hero :deep(.page) { animation: rise .9s .3s cubic-bezier(.2, .8, .2, 1) backwards; }
}
@keyframes rise { from { opacity: 0; transform: translateY(28px); } }

@media (max-width: 1020px) {
  .compare { grid-template-columns: minmax(0, 1fr); }
  .features { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 580px) {
  .hero { padding-top: 32px; }
  .section { padding-top: 72px; }
  .features { grid-template-columns: 1fr; gap: 24px; }
}
</style>
