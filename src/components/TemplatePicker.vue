<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { templates } from '../templates'
import { sample, strength } from '../store'
import Icon from './Icon.vue'
import ResumeThumb from './ResumeThumb.vue'

const props = defineProps({ modelValue: String, resume: Object })
const emit = defineEmits(['update:modelValue'])

const names = Object.keys(templates)
const current = computed(() => names.includes(props.modelValue) ? props.modelValue : names[0])
// A nearly empty resume makes every preview look blank, so show sample content until it fills up.
const example = sample()
const preview = computed(() => strength(props.resume) < 50 ? example : props.resume)
const open = ref(false)
const root = ref(null), button = ref(null), menu = ref(null)

const step = d => emit('update:modelValue', names[(names.indexOf(current.value) + d + names.length) % names.length])

async function show() {
  open.value = true
  await nextTick()
  focusCard(names.indexOf(current.value), true)
}
function close(refocus) {
  open.value = false
  if (refocus) button.value.focus({ preventScroll: true })
}
function pick(name) {
  if (name !== props.modelValue) emit('update:modelValue', name)
  close(true)
}

// Scroll only the menu, never the page behind it.
function focusCard(i, center) {
  const m = menu.value, card = m?.children[i]
  if (!card) return
  card.focus({ preventScroll: true })
  const top = card.offsetTop, bottom = top + card.offsetHeight
  if (center) m.scrollTop = top - (m.clientHeight - card.offsetHeight) / 2
  else if (top - 12 < m.scrollTop) m.scrollTop = top - 12
  else if (bottom + 12 > m.scrollTop + m.clientHeight) m.scrollTop = bottom + 12 - m.clientHeight
}
function onKey(e) {
  if (e.key === 'Escape') { e.preventDefault(); return close(true) }
  if (e.key === 'Tab') return close(true)
  const columns = getComputedStyle(menu.value).gridTemplateColumns.split(' ').length
  const move = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns }[e.key]
  if (!move) return
  e.preventDefault()
  focusCard([...menu.value.children].indexOf(document.activeElement) + move)
}

const onOutside = e => { if (open.value && !root.value.contains(e.target)) close() }
onMounted(() => document.addEventListener('pointerdown', onOutside))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onOutside))
</script>

<template>
  <div ref="root" class="picker">
    <button type="button" class="arrow" aria-label="Previous template" @click="step(-1)">‹</button>
    <button ref="button" type="button" class="current" aria-haspopup="listbox" :aria-expanded="open" :aria-label="`Template: ${current}`" @click="open ? close() : show()">
      <span>{{ current }}</span>
      <Icon name="chevron" size="16" :class="{ up: open }" />
    </button>
    <button type="button" class="arrow" aria-label="Next template" @click="step(1)">›</button>

    <Transition name="menu">
      <div v-if="open" ref="menu" class="menu" role="listbox" aria-label="Templates" @keydown="onKey">
        <button
          v-for="name in names" :key="name" type="button" role="option" class="card" tabindex="-1"
          :class="{ on: name === current }" :aria-selected="name === current" :aria-label="name" @click="pick(name)"
        >
          <ResumeThumb :resume="preview" :template="name" :scale="0.14" :height="140" />
          <b>{{ name }}</b>
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.picker { position: relative; display: flex; align-items: center; gap: 6px; }
.arrow { width: 36px; height: 36px; padding: 0; font-size: 18px; line-height: 1; }
.current { display: flex; align-items: center; justify-content: space-between; width: 170px; height: 36px; padding: 0 11px; background: var(--bg-input); font-size: 13px; font-weight: 600; }
.current :deep(svg) { color: var(--text-muted); transition: transform .25s; }
.current :deep(svg.up) { transform: rotate(180deg); }
.current[aria-expanded="true"] { border-color: var(--accent); }

.menu {
  position: absolute;
  top: calc(100% + 14px);
  left: 0;
  z-index: 20;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(125px, 1fr));
  gap: 10px;
  width: min(580px, calc(100vw - 64px));
  max-height: min(520px, 60vh);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 12px;
  background: var(--bg-elev);
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
}
.card { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 10px 6px 9px; border: 1px solid transparent; border-radius: 9px; background: transparent; color: var(--text-muted); font-size: 12.5px; }
.card:hover { background: var(--bg-hover); color: var(--text); }
.card:focus-visible { outline: none; border-color: var(--accent-hover); }
.card.on { background: var(--accent-soft); border-color: var(--accent); color: var(--text); }

@media (prefers-reduced-motion: no-preference) {
  .menu-enter-active { transition: opacity .18s, transform .25s cubic-bezier(.2, .8, .2, 1); }
  .menu-leave-active { transition: opacity .12s; }
  .menu-enter-from { opacity: 0; transform: translateY(-10px); }
  .menu-leave-to { opacity: 0; }
}
</style>
