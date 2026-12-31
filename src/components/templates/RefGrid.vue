<script setup>
import { join } from './shared'
import LinkText from './LinkText.vue'

// References two per row, with labelled phone and email.
defineProps({ refs: Array })
</script>

<template>
  <div class="refs">
    <div v-for="(r, i) in refs" :key="i" class="ref">
      <b>{{ r.name }}</b>
      <p>{{ join([r.company, r.position], ' / ') }}</p>
      <p v-if="r.phone" class="reach"><strong>Phone:</strong> <LinkText :text="r.phone" as="phone" /></p>
      <p v-if="r.email" class="reach"><strong>Email:</strong> <LinkText :text="r.email" /></p>
    </div>
  </div>
</template>

<style scoped>
.refs { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 24px; }
.ref { min-width: 0; break-inside: avoid; overflow-wrap: anywhere; }
p { margin: 0; }
b { font-size: 15.5px; font-weight: 700; }
.reach { font-size: 11px; line-height: 1.6; }
strong { font-size: 10px; font-weight: 700; }
</style>
