<script setup>
import { computed } from 'vue'
import { getTemplate } from '../templates'

// Scaled-down, non-interactive A4 preview of a resume.
const props = defineProps({ resume: Object, template: String, scale: { type: Number, default: 0.3 }, height: Number })
const comp = computed(() => getTemplate(props.template))
</script>

<template>
  <div class="thumb" :style="{ width: `calc(210mm * ${scale})`, height: height ? height + 'px' : `calc(297mm * ${scale})` }">
    <div class="sheet" inert :style="{ transform: `scale(${scale})` }">
      <component :is="comp" :resume="resume" />
    </div>
  </div>
</template>

<style scoped>
.thumb { position: relative; overflow: hidden; background: #fff; border-radius: 4px; flex-shrink: 0; }
.sheet { text-align: left; position: absolute; top: 0; left: 0; width: 210mm; min-height: 297mm; background: #fff; transform-origin: top left; pointer-events: none; }
</style>
