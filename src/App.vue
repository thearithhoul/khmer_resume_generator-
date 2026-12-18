<script setup>
import { computed } from 'vue'
import { route } from './router'
import HomePage from './pages/HomePage.vue'
import DashboardPage from './pages/DashboardPage.vue'
import Icon from './components/Icon.vue'

const page = computed(() => route.value.startsWith('/dashboard') ? DashboardPage : HomePage)
const isDash = computed(() => route.value.startsWith('/dashboard'))
</script>

<template>
  <nav class="nav no-print">
    <a href="#/" class="brand">
      <span class="brand-mark">ក</span>
      <span>Khmer Resume</span>
      <span class="brand-tag">Studio</span>
    </a>
    <div class="nav-right">
      <div class="links">
        <a href="#/" :class="{ active: !isDash }">Home</a>
        <a href="#/dashboard" :class="{ active: isDash }">Dashboard</a>
      </div>
      <a href="#/dashboard/new" class="nav-cta">
        <Icon name="plus" size="15" />
        <span>New resume</span>
      </a>
    </div>
  </nav>
  <component :is="page" />
</template>
