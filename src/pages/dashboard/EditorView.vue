<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { getResume, displayName, strength, saveResume, syncStatus } from '../../store'
import { user } from '../../auth'
import { templates, getTemplate } from '../../templates'
import { celebrate } from '../../motion'
import CountUp from '../../components/CountUp.vue'
import Icon from '../../components/Icon.vue'
import ResumeForm from '../../components/ResumeForm.vue'

const props = defineProps({ id: String })
const resume = computed(() => getResume(props.id))
const current = computed(() => getTemplate(resume.value?.template))

// Bump "last edited" and persist whenever content or title changes.
watch(() => resume.value?.data, (n, o) => {
  if (n && n === o) {
    resume.value.updatedAt = Date.now()
    saveResume(resume.value)
  }
}, { deep: true })

watch(() => resume.value?.name, (n, o) => {
  if (resume.value && o !== undefined && n !== o) {
    resume.value.updatedAt = Date.now()
    saveResume(resume.value)
  }
})

// Celebrate when the resume becomes complete.
const score = computed(() => resume.value ? strength(resume.value.data) : 0)
const scoreEl = ref(null)
watch(score, (n, o) => { if (n === 100 && o > 0) celebrate(scoreEl.value) })

const setTemplate = name => {
  resume.value.template = name
  resume.value.updatedAt = Date.now()
  saveResume(resume.value)
}
const names = Object.keys(templates)
const stepTemplate = d => setTemplate(names[(names.indexOf(resume.value.template) + d + names.length) % names.length])
const print = () => window.print()

// Auto-fit A4 preview to pane width, with optional manual zoom override.
const previewEl = ref(null)
const autoZoom = ref(1)
const manualZoom = ref(null)
const zoom = computed(() => manualZoom.value ?? autoZoom.value)
const zoomPct = computed(() => Math.round(zoom.value * 100))
const stepZoom = d => { manualZoom.value = Math.min(1.25, Math.max(0.45, Math.round((zoom.value + d) * 20) / 20)) }
const resetZoom = () => { manualZoom.value = null }

let ro
onMounted(() => {
  ro = new ResizeObserver(([e]) => { autoZoom.value = Math.min(1, (e.contentRect.width - 12) / 794) })
  if (previewEl.value) ro.observe(previewEl.value)
})
onBeforeUnmount(() => ro?.disconnect())
</script>

<template>
  <div v-if="!resume" class="missing">
    <h2>Resume not found</h2>
    <p>It may have been deleted.</p>
    <a href="#/dashboard" class="back-btn">← Back to my resumes</a>
  </div>

  <div v-else class="editor">
    <section class="panel no-print">
      <div class="panel-top enter">
        <a href="#/dashboard" class="back"><Icon name="back" size="15" /> My resumes</a>
        <span :key="syncStatus" class="saved-pill pop" :class="syncStatus">
          <Icon v-if="syncStatus === 'saved'" name="check" size="13" />
          {{ syncStatus === 'saving' ? 'Saving…' : syncStatus === 'error' ? 'Sync error' : (user ? 'Synced' : 'Saved') }}
        </span>
      </div>

      <label class="name enter" :style="{ '--i': 1 }">Resume title
        <input v-model="resume.name" :placeholder="displayName({ ...resume, name: '' })" />
      </label>

      <div class="score enter" :style="{ '--i': 1 }">
        <span>Strength</span>
        <div class="bar"><i :style="{ width: score + '%' }" /></div>
        <b ref="scoreEl"><CountUp :value="score" suffix="%" /></b>
      </div>

      <ResumeForm class="enter" :style="{ '--i': 2 }" :resume="resume.data" />
    </section>

    <section class="preview">
      <div class="toolbar no-print enter" :style="{ '--i': 2 }">
        <div class="picker">
          <button type="button" aria-label="Previous template" @click="stepTemplate(-1)">‹</button>
          <select :value="resume.template" aria-label="Template" @change="setTemplate($event.target.value)">
            <option v-for="name in names" :key="name" :value="name">{{ name }}</option>
          </select>
          <button type="button" aria-label="Next template" @click="stepTemplate(1)">›</button>
        </div>

        <div class="tools-right">
          <div class="zoom-ctl">
            <button type="button" @click="stepZoom(-0.1)" title="Zoom out">−</button>
            <button type="button" class="pct" @click="resetZoom" title="Fit to width">{{ zoomPct }}%</button>
            <button type="button" @click="stepZoom(0.1)" title="Zoom in">+</button>
          </div>
          <button class="print pdf-btn" @click="print">
            <Icon name="download" size="15" />
            <span>PDF</span>
          </button>
        </div>
      </div>

      <div ref="previewEl" class="fit">
        <div class="paper enter" :style="{ zoom, '--i': 3 }"><Transition name="tpl" mode="out-in"><component :is="current" :key="resume.template" :resume="resume.data" /></Transition></div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.editor { display: grid; grid-template-columns: 400px 1fr; height: 100%; }
.missing { padding: 64px 24px; text-align: center; }
.missing p { color: var(--text-muted); margin-bottom: 18px; }
.back-btn { color: var(--accent-hover); text-decoration: none; font-weight: 600; }

.panel-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
.back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--text-muted);
  text-decoration: none;
  font-weight: 500;
}
.back:hover { color: var(--text); }
.saved-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--success);
  background: var(--success-soft);
  padding: 3px 9px;
  border-radius: 999px;
}

.saved-pill.saving { color: #fbbf24; background: rgba(251, 191, 36, 0.14); }
.saved-pill.error { color: var(--danger); background: var(--danger-soft); }

.name { margin-bottom: 12px; }
.name input { font-size: 14.5px; font-weight: 600; background: var(--bg-card); }

.score {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--text-muted);
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border);
}
.score .bar { flex: 1; height: 5px; background: rgba(255, 255, 255, 0.08); border-radius: 99px; overflow: hidden; }
.score .bar i { display: block; height: 100%; background: linear-gradient(90deg, #6366f1, #34d399); transition: width .8s cubic-bezier(.2, .8, .2, 1); }
.score b { color: var(--success); }

.toolbar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 8px 10px;
  margin-bottom: 18px;
  border-radius: 12px;
  background: rgba(17, 20, 29, 0.88);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-strong);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35);
}
.picker { display: flex; align-items: center; gap: 6px; }
.picker select { width: 170px; margin: 0; font-weight: 600; }
.picker button { width: 36px; height: 36px; padding: 0; font-size: 18px; line-height: 1; }

.tools-right { display: flex; align-items: center; gap: 8px; }
.zoom-ctl {
  display: flex;
  align-items: center;
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
}
.zoom-ctl button {
  border: none;
  border-radius: 0;
  background: transparent;
  color: var(--text-muted);
  padding: 5px 8px;
  font-size: 12.5px;
}
.zoom-ctl button:hover { color: var(--text); background: rgba(255, 255, 255, 0.06); }
.zoom-ctl .pct { min-width: 44px; font-variant-numeric: tabular-nums; font-size: 11.5px; }

.pdf-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 13px;
  font-size: 12.5px;
  box-shadow: 0 2px 12px var(--accent-glow);
}
.fit { width: 100%; }
@media (prefers-reduced-motion: no-preference) {
  .pdf-btn:hover :deep(svg) { animation: drop .6s ease-in-out infinite; }
  .back :deep(svg) { transition: transform .2s; }
  .back:hover :deep(svg) { transform: translateX(-4px); }
}
@keyframes drop { 50% { transform: translateY(3px); } }

@media (max-width: 1040px) { .editor { grid-template-columns: 1fr; height: auto; } }
@media print {
  .editor { display: block; height: auto; }
  .paper { zoom: 1 !important; }
}
</style>
