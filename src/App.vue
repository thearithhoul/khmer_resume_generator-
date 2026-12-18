<script setup>
import { ref, computed } from 'vue'
import { useResume } from './useResume'
import ResumeForm from './components/ResumeForm.vue'
import ModernTemplate from './components/templates/ModernTemplate.vue'
import ClassicTemplate from './components/templates/ClassicTemplate.vue'
import CreativeTemplate from './components/templates/CreativeTemplate.vue'

const { resume } = useResume()
const templates = { Modern: ModernTemplate, Classic: ClassicTemplate, Creative: CreativeTemplate }
const selected = ref('Modern')
const current = computed(() => templates[selected.value])
</script>

<template>
  <div class="layout">
    <section class="panel no-print">
      <h1>Resume Builder</h1>
      <ResumeForm />
    </section>
    <section class="preview">
      <div class="toolbar no-print">
        <button v-for="(_, name) in templates" :key="name" :class="{ active: selected === name }" @click="selected = name">{{ name }}</button>
        <button class="print" @click="print()">Download PDF</button>
      </div>
      <div class="paper"><component :is="current" :resume="resume" /></div>
    </section>
  </div>
</template>
