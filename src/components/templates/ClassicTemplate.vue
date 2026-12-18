<script setup>
defineProps({ resume: Object })
</script>
<template>
  <div class="classic">
    <header>
      <h1>{{ resume.fullName }}</h1>
      <p>{{ resume.title }}</p>
      <p class="c">{{ resume.email }} | {{ resume.phone }} | {{ resume.address }}</p>
    </header>
    <h2>Summary</h2><p>{{ resume.summary }}</p>
    <h2>Experience</h2>
    <div v-for="(e, i) in resume.experience" :key="i">
      <p><b>{{ e.role }}</b>, {{ e.company }} <i class="d">({{ e.start }} – {{ e.end }})</i></p>
      <p>{{ e.details }}</p>
    </div>
    <h2>Education</h2>
    <p v-for="(e, i) in resume.education" :key="i"><b>{{ e.degree }}</b>, {{ e.school }} <i class="d">({{ e.start }} – {{ e.end }})</i></p>
    <h2>Skills</h2><p>{{ resume.skills }}</p>
  </div>
</template>
<style scoped>
.classic { padding: 40px; font-family: Georgia, 'Noto Sans Khmer', serif; font-size: 13px; color: #111; }
header { text-align: center; border-bottom: 2px solid #111; margin-bottom: 8px; }
h1 { margin: 0; font-size: 28px; letter-spacing: 2px; }
.c { font-size: 12px; color: #444; }
h2 { font-size: 14px; text-transform: uppercase; border-bottom: 1px solid #999; margin: 18px 0 6px; }
.d { color: #666; }
</style>
