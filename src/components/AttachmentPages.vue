<script setup>
// Each attached document image on its own A4 page, after the resume.
defineProps({ attachments: Array, zoom: { type: Number, default: 1 } })
</script>

<template>
  <div v-for="(a, i) in attachments" :key="i" class="paper attachment" :style="{ zoom }">
    <img :src="a.src" :alt="a.name" />
  </div>
</template>

<style scoped>
.attachment { height: 297mm; margin-top: 24px; padding: 12mm; overflow: hidden; }
.attachment img { display: block; width: 100%; height: 100%; object-fit: contain; }
@media print {
  /* Sits above the fixed backdrops some templates repeat on every printed page */
  .attachment { page: resume-bleed; break-before: page; break-inside: avoid; position: relative; z-index: 1; zoom: 1 !important; }
}
</style>
