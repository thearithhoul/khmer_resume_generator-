<script setup>
import { computed } from 'vue'
import { route, navigate } from '../router'
import { resumes, displayName, timeAgo, syncError } from '../store'
import { user, signOutUser } from '../auth'
import { isFirebaseConfigured } from '../firebase'
import Icon from '../components/Icon.vue'
import HistoryView from './dashboard/HistoryView.vue'
import NewResumeView from './dashboard/NewResumeView.vue'
import EditorView from './dashboard/EditorView.vue'

// Sub-routes: /dashboard, /dashboard/new, /dashboard/edit/:id
const view = computed(() => {
  const [, , section, id] = route.value.split('/')
  if (section === 'new') return { comp: NewResumeView, section }
  if (section === 'edit' && id) return { comp: EditorView, section, id }
  return { comp: HistoryView, section: 'history' }
})

const recent = computed(() => [...resumes].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 6))
const logout = async () => { await signOutUser(); navigate('/') }
</script>

<template>
  <div class="shell">
    <aside class="side no-print">
      <a href="#/dashboard/new" class="new-btn">
        <Icon name="plus" size="16" />
        <span>New resume</span>
      </a>

      <nav class="side-nav">
        <a href="#/dashboard" :class="{ active: view.section === 'history' }">
          <span class="nav-label"><Icon name="file" size="15" /> My resumes</span>
          <em :key="resumes.length" class="pop">{{ resumes.length }}</em>
        </a>
        <a href="#/dashboard/new" :class="{ active: view.section === 'new' }">
          <span class="nav-label"><Icon name="grid" size="15" /> Templates</span>
        </a>
      </nav>

      <TransitionGroup v-if="recent.length" name="recent" tag="div" class="recent-wrap">
        <h4 key="title">Recent</h4>
        <a
          v-for="r in recent"
          :key="r.id"
          :href="`#/dashboard/edit/${r.id}`"
          class="recent"
          :class="{ active: view.id === r.id }"
        >
          <span class="r-name">{{ displayName(r) }}</span>
          <small>{{ r.template }} · {{ timeAgo(r.updatedAt) }}</small>
        </a>
      </TransitionGroup>

      <div class="side-foot">
        <div class="cloud-status">
          <span class="dot" :class="{ cloud: user && isFirebaseConfigured }"></span>
          <span>{{ user && isFirebaseConfigured ? 'Firestore synced' : 'Local browser mode' }}</span>
        </div>
        <div v-if="user" class="acct-row">
          <span class="acct-email" :title="user.email">{{ user.email }}</span>
          <button type="button" class="acct-out" @click="logout">Sign out</button>
        </div>
      </div>
    </aside>

    <div class="mobile-bar no-print">
      <a href="#/dashboard" :class="{ active: view.section === 'history' }">My resumes ({{ resumes.length }})</a>
      <a href="#/dashboard/new" :class="{ active: view.section === 'new' }">Templates</a>
    </div>

    <main class="main">
      <div v-if="syncError" class="sync-banner no-print">
        <span>⚠ {{ syncError }}</span>
        <button type="button" @click="syncError = ''">Dismiss</button>
      </div>
      <Transition name="view" mode="out-in">
        <component :is="view.comp" :id="view.id" :key="view.id || view.section" />
      </Transition>
    </main>
  </div>
</template>

<style scoped>
.shell {
  display: grid;
  grid-template-columns: 244px 1fr;
  height: calc(100vh - 60px);
}
.side {
  background: var(--bg-elev);
  border-right: 1px solid var(--border);
  padding: 18px 14px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}
.new-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: linear-gradient(135deg, #6366f1, #7c3aed);
  color: #fff;
  font-weight: 600;
  font-size: 13.5px;
  padding: 10px 14px;
  border-radius: 10px;
  text-decoration: none;
  margin-bottom: 18px;
  box-shadow: 0 4px 16px rgba(99, 102, 241, 0.3);
  transition: transform .15s, box-shadow .15s;
}
.new-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 22px rgba(99, 102, 241, 0.45); }

.side-nav { position: relative; display: flex; flex-direction: column; gap: 4px; }
/* One highlight that slides between the two links */
.side-nav::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: calc(50% - 2px);
  border-radius: 9px;
  background: var(--accent-soft);
  opacity: 0;
  transition: transform .35s cubic-bezier(.3, 1.2, .4, 1), opacity .2s;
}
.side-nav:has(.active)::before { opacity: 1; }
.side-nav:has(a:last-child.active)::before { transform: translateY(calc(100% + 4px)); }
.side-nav a {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 11px;
  border-radius: 9px;
  color: var(--text-muted);
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 500;
  transition: background .15s, color .15s;
}
.nav-label { display: inline-flex; align-items: center; gap: 9px; }
.side-nav a:hover { background: var(--bg-hover); color: var(--text); }
.side-nav a.active { background: transparent; color: #c7d2fe; font-weight: 600; }
.side-nav em {
  font-style: normal;
  font-size: 11px;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-muted);
  padding: 2px 8px;
  border-radius: 999px;
}
.side-nav a.active em { background: rgba(99, 102, 241, 0.3); color: #e0e7ff; }

.recent-wrap { margin-top: 24px; padding-top: 18px; border-top: 1px solid var(--border); }
.recent-wrap h4 {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: var(--text-dim);
  margin: 0 11px 8px;
}
.recent {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 11px;
  border-radius: 9px;
  text-decoration: none;
  color: var(--text-muted);
  transition: background .15s, color .15s;
}
.recent:hover { background: var(--bg-hover); color: var(--text); }
.recent.active { background: var(--bg-card); color: var(--text); box-shadow: inset 2px 0 0 var(--accent); }
.r-name { font-size: 13px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.recent small { font-size: 11px; color: var(--text-dim); }

@media (prefers-reduced-motion: no-preference) {
  .recent-move, .recent-enter-active { transition: transform .4s cubic-bezier(.2, .8, .2, 1), opacity .3s; }
  .recent-enter-from { opacity: 0; transform: translateX(-20px); }
  .new-btn :deep(svg) { transition: transform .35s; }
  .new-btn:hover :deep(svg) { transform: rotate(180deg); }
}

.side-foot {
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.cloud-status {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5px;
  color: var(--text-muted);
  padding: 0 4px;
}
.cloud-status .dot { width: 7px; height: 7px; border-radius: 50%; background: #fbbf24; }
.cloud-status .dot.cloud { background: var(--success); box-shadow: 0 0 8px var(--success); }
.acct-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 0 4px; }
.acct-email { font-size: 11px; color: var(--text-dim); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.acct-out { border: none; background: transparent; color: var(--text-muted); font-size: 11px; padding: 2px 4px; }
.acct-out:hover { background: transparent; color: var(--text); text-decoration: underline; }

.mobile-bar { display: none; }
.main { overflow: auto; min-width: 0; background: var(--bg); }
.sync-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 20px;
  background: var(--danger-soft);
  border-bottom: 1px solid rgba(248, 113, 113, 0.3);
  color: #fecaca;
  font-size: 13px;
}
.sync-banner button {
  padding: 4px 10px;
  font-size: 12px;
  background: transparent;
  border-color: rgba(248, 113, 113, 0.35);
  color: #fecaca;
}

@media (max-width: 860px) {
  .shell { grid-template-columns: 1fr; grid-template-rows: auto 1fr; height: auto; min-height: calc(100vh - 60px); }
  .side { display: none; }
  .mobile-bar {
    display: flex;
    gap: 8px;
    padding: 10px 16px;
    background: var(--bg-elev);
    border-bottom: 1px solid var(--border);
  }
  .mobile-bar a {
    padding: 6px 12px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-muted);
    text-decoration: none;
  }
  .mobile-bar a.active { background: var(--accent-soft); color: #c7d2fe; font-weight: 600; }
}
@media print { .shell { display: block; height: auto; } .main { overflow: visible; background: #fff; } }
</style>
