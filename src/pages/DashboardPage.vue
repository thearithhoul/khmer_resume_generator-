<script setup>
import { computed } from 'vue'
import { route } from '../router'
import { resumes, displayName, timeAgo } from '../store'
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
          <em>{{ resumes.length }}</em>
        </a>
        <a href="#/dashboard/new" :class="{ active: view.section === 'new' }">
          <span class="nav-label"><Icon name="grid" size="15" /> Templates</span>
        </a>
      </nav>

      <div v-if="recent.length" class="recent-wrap">
        <h4>Recent</h4>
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
      </div>
    </aside>

    <div class="mobile-bar no-print">
      <a href="#/dashboard" :class="{ active: view.section === 'history' }">My resumes ({{ resumes.length }})</a>
      <a href="#/dashboard/new" :class="{ active: view.section === 'new' }">Templates</a>
    </div>

    <main class="main">
      <component :is="view.comp" :id="view.id" :key="view.id || view.section" />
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

.side-nav { display: flex; flex-direction: column; gap: 4px; }
.side-nav a {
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
.side-nav a.active { background: var(--accent-soft); color: #c7d2fe; font-weight: 600; }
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

.mobile-bar { display: none; }
.main { overflow: auto; min-width: 0; background: var(--bg); }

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
