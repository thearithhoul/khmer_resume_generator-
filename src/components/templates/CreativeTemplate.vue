<script setup>
defineProps({ resume: Object })
</script>
<template>
  <div class="creative">
    <header>
      <h1>{{ resume.fullName }}</h1>
      <p>{{ resume.title }}</p>
      <div class="chips"><span>{{ resume.email }}</span><span>{{ resume.phone }}</span><span>{{ resume.address }}</span></div>
    </header>
    <section>
      <p class="sum">{{ resume.summary }}</p>
      <h2>Experience</h2>
      <div v-for="(e, i) in resume.experience" :key="i" class="tl">
        <b>{{ e.role }} @ {{ e.company }}</b><small>{{ e.start }} – {{ e.end }}</small><p>{{ e.details }}</p>
      </div>
      <h2>Education</h2>
      <div v-for="(e, i) in resume.education" :key="i" class="tl">
        <b>{{ e.degree }}</b><small>{{ e.school }} · {{ e.start }} – {{ e.end }}</small>
      </div>
      <h2>Skills</h2>
      <div class="skills"><span v-for="s in resume.skills.split(',').filter(x => x.trim())" :key="s">{{ s.trim() }}</span></div>
    </section>
  </div>
</template>
<style scoped>
.creative { font-size: 13px; }
header { background: linear-gradient(135deg, #ff7e5f, #feb47b); color: #fff; padding: 36px 32px; }
h1 { margin: 0; font-size: 32px; }
.chips span { display: inline-block; background: #ffffff33; border-radius: 99px; padding: 3px 12px; margin: 8px 6px 0 0; font-size: 12px; }
section { padding: 24px 32px; }
.sum { font-style: italic; color: #555; }
h2 { color: #ff7e5f; font-size: 16px; margin: 20px 0 8px; }
.tl { border-left: 3px solid #feb47b; padding-left: 12px; margin-bottom: 10px; }
.tl small { display: block; color: #777; }
.skills span { display: inline-block; border: 1px solid #ff7e5f; color: #ff7e5f; border-radius: 6px; padding: 2px 10px; margin: 0 6px 6px 0; }
</style>
