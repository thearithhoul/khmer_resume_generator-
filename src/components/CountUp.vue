<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { reducedMotion } from '../motion'

const props = defineProps({ value: Number, suffix: { type: String, default: '' } })
const shown = ref(reducedMotion() ? props.value : 0)
let frame
function run() {
  cancelAnimationFrame(frame)
  if (reducedMotion()) { shown.value = props.value; return }
  const from = shown.value
  let start
  const tick = now => {
    start ??= now
    const t = Math.min(1, (now - start) / 800)
    shown.value = Math.round(from + (props.value - from) * (1 - (1 - t) ** 3))
    if (t < 1) frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
}
onMounted(run)
watch(() => props.value, run)
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template><span>{{ shown }}{{ suffix }}</span></template>
