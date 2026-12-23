<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import { sample } from '../store'
import { featuredTemplates as names } from '../templates'
import { reducedMotion, useFitScale } from '../motion'
import ResumeThumb from './ResumeThumb.vue'

// A small working editor: it types by itself until the visitor takes over.
defineEmits(['use'])

const resume = reactive(sample())
const tpl = ref(names[0])
const typing = ref('')
const playing = ref(false)
const stage = ref(null)
const scale = useFitScale(stage, 0.68)

const script = [
  ['title', 'Senior Frontend Developer'],
  ['tpl', names[1]],
  ['fullName', 'សុខ ដារ៉ា'],
  ['title', 'អ្នកអភិវឌ្ឍន៍គេហទំព័រ'],
  ['tpl', names[2]],
  ['fullName', 'Sok Dara'],
  ['title', 'Web Developer'],
  ['tpl', names[3]],
  ['title', 'Frontend Developer'],
  ['tpl', names[0]],
]

// Split by visible character so Khmer vowels and subscripts are never typed on their own.
const chars = t => 'Segmenter' in Intl
  ? [...new Intl.Segmenter('km', { granularity: 'grapheme' }).segment(t)].map(s => s.segment)
  : [...t]

let run = 0
let timer
let step = 0
const wait = ms => new Promise(r => { timer = setTimeout(r, ms) })

async function play() {
  const id = ++run
  playing.value = true
  await wait(1400)
  while (id === run) {
    const [key, value] = script[step]
    if (key === 'tpl') tpl.value = value
    else {
      typing.value = key
      for (let c = chars(resume[key]); c.length && id === run;) {
        c.pop()
        resume[key] = c.join('')
        await wait(28)
      }
      for (const c of chars(value)) {
        if (id !== run) return
        resume[key] += c
        await wait(75)
      }
      if (id !== run) return
      typing.value = ''
    }
    step = (step + 1) % script.length
    await wait(key === 'tpl' ? 2200 : 900)
  }
}
function stop() {
  run++
  clearTimeout(timer)
  playing.value = false
  // Never leave a half-typed word behind.
  if (typing.value) {
    resume[typing.value] = script[step][1]
    step = (step + 1) % script.length
    typing.value = ''
  }
}

// Typing or choosing a template hands control to the visitor. Clicking in and out does not.
let taken = false
let visible = false
let io
const take = () => { taken = true; stop() }
const pick = n => { take(); tpl.value = n }
const restart = () => { if (!taken && visible && !playing.value && !reducedMotion()) play() }
onMounted(() => {
  io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    visible ? restart() : stop()
  })
  io.observe(stage.value)
})
onBeforeUnmount(() => { io?.disconnect(); stop() })
</script>

<template>
  <div class="demo">
    <div class="side">
      <slot />
      <div class="fields">
        <label :class="{ typing: typing === 'fullName' }">Your name
          <input v-model="resume.fullName" autocomplete="off" placeholder="Sok Dara" @focus="stop" @blur="restart" @input="take" />
        </label>
        <label :class="{ typing: typing === 'title' }">Your job title
          <input v-model="resume.title" autocomplete="off" placeholder="Frontend Developer" @focus="stop" @blur="restart" @input="take" />
        </label>
      </div>

      <div class="bar">
        <div class="tabs" role="group" aria-label="Template">
          <button v-for="n in names" :key="n" type="button" :class="{ active: tpl === n }" :aria-pressed="tpl === n" @click="pick(n)">{{ n }}</button>
        </div>
        <button type="button" class="use" @click="stop(); $emit('use', tpl, JSON.parse(JSON.stringify(resume)))">Continue</button>
      </div>
    </div>

    <div ref="stage" class="preview-side">
      <div class="page" :style="{ height: 1123 * scale * 0.8 + 'px', width: 794 * scale + 'px' }" aria-hidden="true">
        <Transition name="swap">
          <ResumeThumb :key="tpl" class="sheet-now" :resume="resume" :template="tpl" :scale="scale" />
        </Transition>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 540px); gap: 56px; align-items: center; }
/* Always one straight line, on phones too */
.fields { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 34px; }
label { margin: 0; font-size: 13.5px; color: var(--text); }
input { height: 48px; margin-top: 7px; padding: 0 14px; font-size: 16px; line-height: 1.6; background: var(--bg-card); }
.typing input { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }

.bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-top: 12px; }
.tabs { display: flex; gap: 4px; }
.tabs button { padding: 9px 13px; border-color: transparent; background: transparent; color: var(--text-muted); font-size: 14px; }
.tabs button:hover { color: var(--text); }
.tabs button.active { background: var(--bg-hover); border-color: var(--border-strong); color: var(--text); }
.use { padding: 9px 18px; background: var(--text); border-color: var(--text); color: var(--bg); font-size: 14px; font-weight: 600; }
.use:hover { background: #fff; }

.page { position: relative; margin: 0 auto; overflow: hidden; border-radius: 8px 8px 0 0; background: #fff; }
.sheet-now { position: absolute; inset: 0 auto auto 0; }
.swap-enter-active { transition: transform .7s cubic-bezier(.2, .8, .2, 1); z-index: 1; }
.swap-leave-active { transition: transform .7s cubic-bezier(.2, .8, .2, 1), filter .7s; }
.swap-enter-from { transform: translateY(100%); }
.swap-leave-to { transform: scale(.95); filter: brightness(.6); }

@media (max-width: 1020px) {
  .demo { grid-template-columns: minmax(0, 1fr); gap: 32px; }
}
@media (max-width: 480px) {
  .tabs { width: 100%; justify-content: space-between; }
  .use { width: 100%; padding: 13px; }
}
@media (prefers-reduced-motion: reduce) {
  .swap-enter-active, .swap-leave-active { transition: none; }
}
</style>
