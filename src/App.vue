<script setup>
import { computed, watch, watchEffect } from 'vue'
import { route, navigate } from './router'
import { user, authReady, localMode, signOutUser } from './auth'
import { resumes, resumesLoading } from './store'
import { isFirebaseConfigured } from './firebase'
import HomePage from './pages/HomePage.vue'
import DashboardPage from './pages/DashboardPage.vue'
import AuthPage from './pages/AuthPage.vue'
import Icon from './components/Icon.vue'
import DashboardLoading from './components/DashboardLoading.vue'
import CreateScreen from './components/CreateScreen.vue'
import { screen, playScreen } from './screen'

const isDash = computed(() => route.value.startsWith('/dashboard'))
const isLogin = computed(() => route.value === '/login')
const needsAuth = computed(() => isDash.value && !user.value && !localMode.value)

// One loading screen covers both the session check and the first fetch of resumes.
// The template picker needs no saved data, so it only waits for the session.
const dashLoading = computed(() => isDash.value && (
  !authReady.value || (resumesLoading.value && !resumes.length && route.value !== '/dashboard/new')
))

// Play the opening moment each time the template list is entered.
const onTemplates = computed(() => route.value === '/dashboard/new' && !needsAuth.value && !dashLoading.value)
watch(onTemplates, yes => { if (yes) playScreen({ kind: 'templates' }) }, { immediate: true })
watchEffect(() => document.body.classList.toggle('screen-on', Boolean(screen.value)))

const page = computed(() => {
  if (isLogin.value || needsAuth.value) return AuthPage
  if (isDash.value) return DashboardPage
  return HomePage
})

const userLabel = computed(() => user.value?.displayName || user.value?.email?.split('@')[0] || '')
const userInitial = computed(() => (userLabel.value[0] || 'U').toUpperCase())

async function logout() {
  await signOutUser()
  navigate('/')
}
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
        <a href="#/" :class="{ active: !isDash && !isLogin }">Home</a>
        <a href="#/dashboard" :class="{ active: isDash }">Dashboard</a>
      </div>

      <template v-if="user">
        <a href="#/dashboard/new" class="nav-cta">
          <Icon name="plus" size="15" />
          <span>New resume</span>
        </a>
        <div class="user-chip" :title="user.email">
          <img v-if="user.photoURL" :src="user.photoURL" alt="" class="u-pic" />
          <span v-else class="u-init">{{ userInitial }}</span>
          <span class="u-name">{{ userLabel }}</span>
        </div>
        <button type="button" class="signout-btn" @click="logout">Sign out</button>
      </template>

      <template v-else>
        <a v-if="isFirebaseConfigured" href="#/login" class="nav-cta">Sign in</a>
        <a v-else href="#/dashboard/new" class="nav-cta">
          <Icon name="plus" size="15" />
          <span>New resume</span>
        </a>
      </template>
    </div>
  </nav>

  <DashboardLoading v-if="dashLoading" :message="route.startsWith('/dashboard/edit') ? 'Opening your resume' : 'Loading your resumes'" />
  <component v-else :is="page" />

  <Transition name="screen"><CreateScreen v-if="screen" :key="screen.kind" /></Transition>
</template>

<style scoped>
.user-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 10px 4px 4px;
  border-radius: 999px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  font-size: 12.5px;
  color: var(--text);
}
.u-pic, .u-init {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
}
.u-init {
  background: var(--accent-soft);
  color: #c7d2fe;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 11px;
}
.u-name { max-width: 110px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.signout-btn {
  padding: 6px 11px;
  font-size: 12.5px;
  background: transparent;
  color: var(--text-muted);
  border-color: var(--border);
}
.signout-btn:hover { color: var(--text); background: var(--bg-hover); }
@media (max-width: 720px) { .user-chip { display: none; } }
</style>
