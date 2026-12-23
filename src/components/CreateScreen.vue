<script setup>
import { computed, onMounted, onBeforeUnmount } from 'vue'
import { sample } from '../store'
import { featuredTemplates } from '../templates'
import { screen, closeScreen } from '../screen'
import ResumeThumb from './ResumeThumb.vue'

// Keep what this screen started with, so it does not go blank while fading out.
const { kind, template, data } = screen.value
const example = sample()
const message = computed(() => kind === 'create' ? `Setting up your ${template} resume` : 'Getting your templates ready')

const onKey = e => { if (e.key === 'Escape') closeScreen() }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="screen no-print" role="status" @click="closeScreen">
    <div v-if="kind === 'create'" class="build" aria-hidden="true">
      <div class="draw"><ResumeThumb :resume="data" :template="template" :scale="0.4" /></div>
      <i class="pen" />
    </div>
    <div v-else class="deck" aria-hidden="true">
      <div v-for="(t, i) in featuredTemplates" :key="t" class="leaf" :style="{ '--o': i - 1.5, '--i': i }">
        <ResumeThumb :resume="example" :template="t" :scale="0.27" />
      </div>
    </div>
    <p>{{ message }}</p>
  </div>
</template>

<style scoped>
.screen { position: fixed; inset: 0; z-index: 100; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; overflow: hidden; background: var(--bg); cursor: pointer; }
p { margin: 0; font-size: 18px; font-weight: 600; letter-spacing: -0.01em; }

/* Creating: the chosen template draws itself onto a blank page */
.build { position: relative; background: #fff; border-radius: 4px; box-shadow: 0 30px 80px rgba(0, 0, 0, 0.55); }
.pen { position: absolute; left: -14px; right: -14px; top: 100%; height: 3px; border-radius: 3px; background: var(--accent-hover); box-shadow: 0 0 18px 2px var(--accent); opacity: 0; }

/* Templates: pages fan out of a single pile */
.deck { position: relative; width: 215px; height: 304px; margin-bottom: 44px; }
.leaf { position: absolute; inset: 0; transform-origin: 50% 130%; transform: rotate(calc(var(--o) * 13deg)); box-shadow: -6px 10px 34px rgba(0, 0, 0, 0.45); border-radius: 4px; }

@media (prefers-reduced-motion: no-preference) {
  .build { animation: page-in .45s cubic-bezier(.2, .8, .2, 1) backwards; }
  .draw { animation: draw 1.25s .3s cubic-bezier(.45, 0, .3, 1) backwards; }
  .pen { animation: pen 1.25s .3s cubic-bezier(.45, 0, .3, 1); }
  .leaf { animation: fan 1s calc(.12s + var(--i) * .05s) cubic-bezier(.3, 1.3, .4, 1) backwards; }
  p { animation: page-in .5s .1s cubic-bezier(.2, .8, .2, 1) backwards; }
}
@keyframes page-in { from { opacity: 0; transform: translateY(24px); } }
@keyframes draw { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0); } }
@keyframes pen { 0% { top: 0; opacity: 1; } 88% { opacity: 1; } 100% { top: 100%; opacity: 0; } }
@keyframes fan { from { transform: rotate(0) translateY(40px); } }
@media (max-width: 580px) { .leaf { transform: rotate(calc(var(--o) * 8deg)); } }
</style>
