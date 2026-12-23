<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { range, lines } from './templates/shared'
import { reducedMotion, useFitScale } from '../motion'
import ResumeThumb from './ResumeThumb.vue'

// Drag to compare the same details as plain notes and as a finished resume.
defineProps({ resume: Object, template: String })

const box = ref(null)
const scale = useFitScale(box, 0.68)
const cut = ref(50)

const ease = t => 1 - (1 - t) ** 3
let io
let frame
const halt = () => cancelAnimationFrame(frame)
onMounted(() => {
  if (reducedMotion()) return
  cut.value = 94
  io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return
    io.disconnect()
    let start
    const tick = now => {
      start ??= now
      // Sweep across to show the whole finished page, hold, then settle in the middle.
      const t = now - start
      if (t < 1600) cut.value = 94 - 94 * ease(t / 1600)
      else if (t > 2500) cut.value = 45 * ease(Math.min(1, (t - 2500) / 1000))
      if (t < 3500) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }, { threshold: 0.4 })
  io.observe(box.value)
})
onBeforeUnmount(() => { io?.disconnect(); halt() })
</script>

<template>
  <div ref="box" class="box">
    <div class="compare" :style="{ width: 794 * scale + 'px', height: 800 * scale + 'px', '--cut': cut + '%' }">
      <div class="notes" :style="{ transform: `scale(${scale})` }" aria-hidden="true">
        <p>{{ resume.fullName }}<br />{{ resume.title }}<br />{{ resume.phone }}, {{ resume.email }}<br />{{ resume.address }}</p>
        <p>{{ resume.summary }}</p>
        <p>EXPERIENCE</p>
        <p v-for="e in resume.experience" :key="e.company">{{ e.role }}, {{ e.company }}, {{ range(e) }}<template v-for="l in lines(e.details)" :key="l"><br />- {{ l }}</template></p>
        <p>EDUCATION</p>
        <p v-for="e in resume.education" :key="e.school">{{ e.degree }}, {{ e.school }}, {{ range(e) }}</p>
        <p>SKILLS<br />{{ resume.skills.map(s => s.name).join(', ') }}</p>
      </div>
      <div class="after" aria-hidden="true"><ResumeThumb :resume="resume" :template="template" :scale="scale" /></div>
      <div class="line" aria-hidden="true"><i>‹ ›</i></div>
      <input v-model.number="cut" type="range" min="0" max="100" step="0.1" aria-label="Compare plain notes with the finished resume" @pointerdown="halt" @keydown="halt" />
    </div>
  </div>
</template>

<style scoped>
.box { width: 100%; }
.compare { position: relative; margin: 0 auto; overflow: hidden; border-radius: 6px; background: #fff; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45); }
.notes { position: absolute; width: 794px; padding: 50px 60px; transform-origin: top left; color: #222; font: 16px/1.5 'Times New Roman', 'Noto Sans Khmer', serif; }
.notes p { margin: 0 0 16px; }
.after { position: absolute; inset: 0; clip-path: inset(0 0 0 var(--cut)); }
.line { position: absolute; top: 0; bottom: 0; left: var(--cut); width: 2px; margin-left: -1px; background: var(--accent); pointer-events: none; }
.line i { position: absolute; top: 50%; left: 50%; translate: -50% -50%; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: var(--accent); color: #fff; font-style: normal; font-size: 18px; }
input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; padding: 0; opacity: 0; cursor: ew-resize; touch-action: pan-y; }
.compare:focus-within .line i { outline: 3px solid #fff; outline-offset: 2px; }
</style>
