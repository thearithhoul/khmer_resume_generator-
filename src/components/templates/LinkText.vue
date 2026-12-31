<script setup>
import { computed } from 'vue'
import { linkify } from '../../links'

// Resume text with clickable links. Pass a list to join several values;
// each may be a string or { text, as } where `as` is 'url' or 'phone'.
const props = defineProps({ text: [String, Array], as: String, sep: { type: String, default: ' · ' } })
const parts = computed(() => [props.text].flat()
  .map(p => p && typeof p === 'object' ? p : { text: p, as: props.as })
  .filter(p => p.text)
  .flatMap((p, i) => [...(i ? [{ text: props.sep }] : []), ...linkify(p.text, p.as)]))
</script>

<template>
  <template v-for="(p, i) in parts" :key="i"><a v-if="p.href" class="cv-link" :href="p.href" target="_blank" rel="noopener noreferrer">{{ p.text }}</a><template v-else>{{ p.text }}</template></template>
</template>

<style>
.cv-link { color: inherit; text-decoration: underline; text-decoration-thickness: 0.5px; text-underline-offset: 2px; }
</style>
