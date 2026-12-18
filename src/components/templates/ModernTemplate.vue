<script setup>
defineProps({ resume: Object })
</script>
<template>
  <div class="modern">
    <aside>
      <h1>{{ resume.fullName }}</h1>
      <p class="t">{{ resume.title }}</p>
      <h3>Contact</h3>
      <p>{{ resume.email }}</p><p>{{ resume.phone }}</p><p>{{ resume.address }}</p>
      <h3>Skills</h3>
      <ul><li v-for="s in resume.skills.split(',').filter(x => x.trim())" :key="s">{{ s.trim() }}</li></ul>
    </aside>
    <main>
      <h3>Profile</h3><p>{{ resume.summary }}</p>
      <h3>Experience</h3>
      <div v-for="(e, i) in resume.experience" :key="i" class="item">
        <b>{{ e.role }}</b> · {{ e.company }}<small>{{ e.start }} – {{ e.end }}</small>
        <p>{{ e.details }}</p>
      </div>
      <h3>Education</h3>
      <div v-for="(e, i) in resume.education" :key="i" class="item">
        <b>{{ e.degree }}</b> · {{ e.school }}<small>{{ e.start }} – {{ e.end }}</small>
      </div>
    </main>
  </div>
</template>
<style scoped>
.modern { display: grid; grid-template-columns: 32% 1fr; min-height: 100%; font-size: 13px; }
aside { background: #1f3a5f; color: #fff; padding: 28px 20px; }
aside h1 { font-size: 24px; margin: 0; }
aside .t { opacity: .8; margin-top: 4px; }
aside h3 { border-bottom: 1px solid #ffffff55; padding-bottom: 4px; margin-top: 24px; text-transform: uppercase; font-size: 12px; letter-spacing: 1px; }
aside ul { padding-left: 16px; }
main { padding: 28px; }
main h3 { color: #1f3a5f; text-transform: uppercase; font-size: 13px; letter-spacing: 1px; border-bottom: 2px solid #1f3a5f; padding-bottom: 4px; }
.item small { float: right; color: #666; }
</style>
