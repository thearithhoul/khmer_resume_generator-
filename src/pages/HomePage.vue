<script setup>
import { ref } from 'vue'
import { sample, createResume } from '../store'
import { user, localMode } from '../auth'
import { isFirebaseConfigured } from '../firebase'
import { templates, templateInfo } from '../templates'
import { navigate } from '../router'
import Icon from '../components/Icon.vue'
import ResumeThumb from '../components/ResumeThumb.vue'

const resume = sample()
const names = Object.keys(templates)
const previewTpl = ref('Professional')

const features = [
  { icon: 'translate', title: 'Khmer & English Native', text: 'Write in Khmer, English, or bilingual. Crisp Noto Sans Khmer & display typography in every PDF.' },
  { icon: 'sparkles', title: 'Live Studio Preview', text: 'See every edit update in real time on an exact A4 sheet with zoom controls and instant print.' },
  { icon: 'grid', title: '4 Designer Templates', text: 'Switch between Elegant, Corporate, Professional, and Executive layouts in a single click.' },
  { icon: 'file', title: 'Local Resume History', text: 'Every resume you build is auto-saved in your browser. Duplicate, tweak, and manage versions privately.' },
]

const startWith = name => {
  if (isFirebaseConfigured && !user.value && !localMode.value) return navigate('/login')
  navigate(`/dashboard/edit/${createResume(name, sample())}`)
}
</script>

<template>
  <div class="home">
    <div class="glow" aria-hidden="true"></div>

    <section class="hero">
      <div class="hero-copy">
        <div class="badge">
          <span class="dot"></span>
          <span>បង្កើតប្រវត្តិរូបសង្ខេប · Free Resume Studio</span>
        </div>
        <h1>
          Craft a standout resume<br />
          <span class="grad">built for Cambodia.</span>
        </h1>
        <p class="lead">
          Design clean, print-ready A4 resumes in Khmer or English. Pick a designer template, edit with live preview, and keep all your resumes organized in one private workspace.
        </p>
        <div class="cta">
          <a href="#/dashboard/new" class="btn primary">Start building free →</a>
          <a href="#/dashboard" class="btn glass">Open dashboard</a>
        </div>
        <div class="trust">
          <span><Icon name="check" size="14" /> Free forever</span>
          <span><Icon name="check" size="14" /> No account needed</span>
          <span><Icon name="check" size="14" /> Print-ready A4 PDF</span>
        </div>
      </div>

      <div class="showcase">
        <div class="stage-bar">
          <div class="dots-win"><i /><i /><i /></div>
          <div class="tpl-tabs">
            <button
              v-for="name in names"
              :key="name"
              :class="{ active: previewTpl === name }"
              @click="previewTpl = name"
            >{{ name }}</button>
          </div>
        </div>
        <div class="stage-body">
          <div class="sheet-wrap">
            <ResumeThumb :resume="resume" :template="previewTpl" :scale="0.46" :height="430" />
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="sec-head">
        <span class="eyebrow">Why Khmer Resume Studio</span>
        <h2>Everything you need, zero clutter</h2>
      </div>
      <div class="bento">
        <div v-for="f in features" :key="f.title" class="bento-card">
          <div class="icon-box"><Icon :name="f.icon" size="20" /></div>
          <h3>{{ f.title }}</h3>
          <p>{{ f.text }}</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="sec-head row-head">
        <div>
          <span class="eyebrow">Templates</span>
          <h2>Start with a proven design</h2>
        </div>
        <a href="#/dashboard/new" class="see-all">Browse all templates →</a>
      </div>
      <div class="tpl-grid">
        <button v-for="name in names" :key="name" class="tpl-card" @click="startWith(name)">
          <div class="tpl-stage">
            <ResumeThumb :resume="resume" :template="name" :scale="0.26" :height="250" />
          </div>
          <div class="tpl-meta">
            <div>
              <b>{{ name }}</b>
              <span>{{ templateInfo[name] }}</span>
            </div>
            <span class="go">Use →</span>
          </div>
        </button>
      </div>
    </section>

    <section class="cta-banner">
      <div>
        <h2>Ready to build your next resume?</h2>
        <p>Pick a template, customize your details, and export a crisp PDF in minutes.</p>
      </div>
      <a href="#/dashboard/new" class="btn primary">Create my resume →</a>
    </section>

    <footer>
      <span>© {{ new Date().getFullYear() }} Khmer Resume Studio</span>
      <span>Built for Khmer &amp; English · 100% private in your browser</span>
    </footer>
  </div>
</template>

<style scoped>
.home {
  position: relative;
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px 48px;
  overflow: hidden;
}
.glow {
  position: absolute;
  top: -140px;
  left: 50%;
  transform: translateX(-50%);
  width: 900px;
  height: 460px;
  background: radial-gradient(ellipse at center, rgba(99, 102, 241, 0.22), rgba(139, 92, 246, 0.08) 45%, transparent 72%);
  pointer-events: none;
  z-index: 0;
}

.hero {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 48px;
  align-items: center;
  padding: 56px 0 64px;
}
.badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 13px;
  border-radius: 999px;
  background: rgba(99, 102, 241, 0.12);
  border: 1px solid rgba(99, 102, 241, 0.28);
  color: #c7d2fe;
  font-size: 12.5px;
  font-weight: 500;
}
.badge .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 8px var(--success);
}
.hero h1 {
  font-size: 48px;
  line-height: 1.08;
  letter-spacing: -0.03em;
  margin: 20px 0 18px;
  color: var(--text);
}
.grad {
  background: linear-gradient(135deg, #818cf8 0%, #c084fc 50%, #38bdf8 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.lead {
  font-size: 16px;
  line-height: 1.65;
  color: var(--text-muted);
  max-width: 500px;
  margin: 0;
}
.cta { display: flex; gap: 12px; margin-top: 28px; flex-wrap: wrap; }
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 22px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 14px;
  text-decoration: none;
  transition: transform .15s, box-shadow .15s, background .15s, border-color .15s;
}
.btn.primary {
  background: linear-gradient(135deg, #6366f1, #7c3aed);
  color: #fff;
  box-shadow: 0 6px 24px rgba(99, 102, 241, 0.35);
}
.btn.primary:hover { transform: translateY(-1px); box-shadow: 0 10px 30px rgba(99, 102, 241, 0.48); }
.btn.glass {
  background: var(--bg-card);
  color: var(--text);
  border: 1px solid var(--border-strong);
}
.btn.glass:hover { background: var(--bg-hover); border-color: rgba(255, 255, 255, 0.25); }
.trust {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 26px;
  font-size: 12.5px;
  color: var(--text-dim);
}
.trust span { display: inline-flex; align-items: center; gap: 6px; }
.trust :deep(svg) { color: var(--success); }

/* Interactive studio frame */
.showcase {
  background: var(--bg-elev);
  border: 1px solid var(--border-strong);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.04);
}
.stage-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  background: rgba(255, 255, 255, 0.02);
  border-bottom: 1px solid var(--border);
}
.dots-win { display: flex; gap: 6px; }
.dots-win i { width: 9px; height: 9px; border-radius: 50%; background: rgba(255, 255, 255, 0.14); }
.tpl-tabs { display: flex; gap: 4px; flex-wrap: wrap; }
.tpl-tabs button {
  padding: 4px 10px;
  font-size: 11.5px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-muted);
}
.tpl-tabs button:hover { color: var(--text); background: rgba(255, 255, 255, 0.05); }
.tpl-tabs button.active {
  background: var(--accent-soft);
  border-color: rgba(99, 102, 241, 0.4);
  color: #c7d2fe;
}
.stage-body {
  padding: 20px 20px 0;
  display: flex;
  justify-content: center;
  background:
    radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px),
    #0d1017;
  background-size: 18px 18px;
}
.sheet-wrap {
  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.6);
  border-radius: 4px 4px 0 0;
  overflow: hidden;
}

.section { position: relative; z-index: 1; padding: 36px 0; }
.sec-head { margin-bottom: 24px; }
.row-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; }
.eyebrow {
  display: inline-block;
  font-size: 11.5px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--accent-hover);
  margin-bottom: 6px;
}
.sec-head h2 { margin: 0; font-size: 28px; letter-spacing: -0.02em; color: var(--text); }
.see-all { color: var(--accent-hover); text-decoration: none; font-size: 13.5px; font-weight: 600; }
.see-all:hover { text-decoration: underline; }

.bento { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.bento-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 22px;
  transition: border-color .15s, transform .15s;
}
.bento-card:hover { border-color: rgba(99, 102, 241, 0.4); transform: translateY(-2px); }
.icon-box {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--accent-soft);
  color: var(--accent-hover);
  display: grid;
  place-items: center;
  margin-bottom: 14px;
}
.bento-card h3 { margin: 0 0 8px; font-size: 15px; color: var(--text); }
.bento-card p { margin: 0; font-size: 13px; line-height: 1.55; color: var(--text-muted); }

.tpl-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.tpl-card {
  padding: 0;
  text-align: left;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: border-color .15s, transform .15s, box-shadow .15s;
}
.tpl-card:hover {
  border-color: var(--accent);
  transform: translateY(-3px);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.45);
}
.tpl-stage {
  background:
    radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px),
    #0d1017;
  background-size: 14px 14px;
  padding: 16px 0 0;
  display: flex;
  justify-content: center;
  border-bottom: 1px solid var(--border);
}
.tpl-meta {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  justify-content: space-between;
}
.tpl-meta b { display: block; font-size: 14.5px; color: var(--text); margin-bottom: 3px; }
.tpl-meta span { font-size: 12px; color: var(--text-muted); line-height: 1.45; display: block; }
.tpl-meta .go { color: var(--accent-hover); font-weight: 600; font-size: 12.5px; }

.cta-banner {
  margin-top: 32px;
  padding: 36px 40px;
  border-radius: 18px;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.1) 50%, rgba(16, 185, 129, 0.08));
  border: 1px solid rgba(99, 102, 241, 0.3);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}
.cta-banner h2 { margin: 0 0 6px; font-size: 24px; letter-spacing: -0.02em; }
.cta-banner p { margin: 0; color: var(--text-muted); font-size: 14px; }

footer {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
  color: var(--text-dim);
  font-size: 12.5px;
}

@media (max-width: 980px) {
  .hero { grid-template-columns: 1fr; padding: 36px 0 40px; }
  .hero h1 { font-size: 36px; }
  .bento, .tpl-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 580px) {
  .bento, .tpl-grid { grid-template-columns: 1fr; }
  .cta-banner { padding: 26px 22px; }
}
</style>
