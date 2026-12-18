<script setup>
import { useResume } from '../useResume'
const { resume, reset, addExperience, addEducation } = useResume()
</script>

<template>
  <form class="form" @submit.prevent>
    <h2>Personal Info</h2>
    <label>Full name <input v-model="resume.fullName" /></label>
    <label>Job title <input v-model="resume.title" /></label>
    <div class="row">
      <label>Email <input v-model="resume.email" type="email" /></label>
      <label>Phone <input v-model="resume.phone" /></label>
    </div>
    <label>Address <input v-model="resume.address" /></label>
    <label>Summary <textarea v-model="resume.summary" rows="3" /></label>

    <h2>Experience</h2>
    <div v-for="(e, i) in resume.experience" :key="i" class="card">
      <div class="row">
        <label>Company <input v-model="e.company" /></label>
        <label>Role <input v-model="e.role" /></label>
      </div>
      <div class="row">
        <label>Start <input v-model="e.start" /></label>
        <label>End <input v-model="e.end" /></label>
      </div>
      <label>Details <textarea v-model="e.details" rows="2" /></label>
      <button type="button" class="link" @click="resume.experience.splice(i, 1)">Remove</button>
    </div>
    <button type="button" @click="addExperience">+ Add experience</button>

    <h2>Education</h2>
    <div v-for="(e, i) in resume.education" :key="i" class="card">
      <label>School <input v-model="e.school" /></label>
      <label>Degree <input v-model="e.degree" /></label>
      <div class="row">
        <label>Start <input v-model="e.start" /></label>
        <label>End <input v-model="e.end" /></label>
      </div>
      <button type="button" class="link" @click="resume.education.splice(i, 1)">Remove</button>
    </div>
    <button type="button" @click="addEducation">+ Add education</button>

    <h2>Skills</h2>
    <label>Comma separated <input v-model="resume.skills" /></label>

    <button type="button" class="link" @click="reset">Reset to sample data</button>
  </form>
</template>
