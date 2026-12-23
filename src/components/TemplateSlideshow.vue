<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { featuredTemplates as names, templateInfo } from '../templates'
import ResumeThumb from './ResumeThumb.vue'

// Four featured templates turning like a carousel. It never stops.
defineProps({ resume: Object })
defineEmits(['pick'])

const PLACES = ['front', 'right', 'back', 'left']
const current = ref(0)
const place = i => PLACES[(i - current.value + names.length) % names.length]
const name = computed(() => names[current.value])

const stage = ref(null)
const width = ref(360)
let ro, timer
onMounted(() => {
  ro = new ResizeObserver(([e]) => { width.value = Math.min(400, e.contentRect.width * 0.64) })
  ro.observe(stage.value)
  timer = setInterval(() => { current.value = (current.value + 1) % names.length }, 2800)
})
onBeforeUnmount(() => { ro?.disconnect(); clearInterval(timer) })
</script>

<template>
  <div class="show">
    <div ref="stage" class="stage" :style="{ height: width * 1.3 + 'px' }">
      <button
        v-for="(n, i) in names"
        :key="n"
        type="button"
        :class="['card', place(i)]"
        :style="{ width: width + 'px', marginLeft: -width / 2 + 'px' }"
        :aria-label="`Use the ${n} template`"
        :tabindex="place(i) === 'back' ? -1 : 0"
        @click="$emit('pick', n)"
      >
        <ResumeThumb aria-hidden="true" :resume="resume" :template="n" :scale="width / 794" :height="width * 1.3" />
      </button>
    </div>
    <div class="caption">
      <Transition name="cap" mode="out-in">
        <div :key="name"><b>{{ name }}</b><p>{{ templateInfo[name] }}</p></div>
      </Transition>
      <button type="button" class="use" @click="$emit('pick', name)">Use this template</button>
    </div>
  </div>
</template>

<style scoped>
.stage { position: relative; }
.card {
  position: absolute;
  top: 0;
  left: 50%;
  padding: 0;
  border: 0;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 26px 60px rgba(0, 0, 0, 0.5);
  transition: transform .9s cubic-bezier(.45, 0, .15, 1), filter .9s;
}
.front { z-index: 3; }
.right { z-index: 2; transform: translateX(76%) scale(.8); filter: brightness(.55); }
.left { z-index: 2; transform: translateX(-76%) scale(.8); filter: brightness(.55); }
.back { z-index: 1; transform: scale(.62); filter: brightness(.3); }
.card:focus-visible { outline: 3px solid var(--accent-hover); outline-offset: 3px; }

.caption { margin-top: 26px; text-align: center; }
.caption b { font-size: 21px; letter-spacing: -0.02em; }
.caption p { margin: 4px 0 0; min-height: 1.6em; font-size: 15px; line-height: 1.6; color: var(--text-muted); }
.use { margin-top: 16px; padding: 12px 22px; border-color: transparent; border-radius: 10px; background: #575af0; color: #fff; font-size: 15px; font-weight: 600; }
.use:hover { background: #4a4ddb; }
.cap-enter-active, .cap-leave-active { transition: opacity .25s, transform .25s; }
.cap-enter-from { opacity: 0; transform: translateY(8px); }
.cap-leave-to { opacity: 0; transform: translateY(-8px); }

@media (max-width: 580px) { .caption p { min-height: 3.2em; } }
/* Still rotates for people who reduce motion, but swaps instead of sliding. */
@media (prefers-reduced-motion: reduce) { .card, .cap-enter-active, .cap-leave-active { transition: none; } }
</style>
