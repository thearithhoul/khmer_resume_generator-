<script setup>
import { ref, computed } from 'vue'
import { resumes, displayName, timeAgo, strength, duplicateResume, removeResume } from '../../store'
import { user } from '../../auth'
import { navigate } from '../../router'
import { templateCount } from '../../templates'
import CountUp from '../../components/CountUp.vue'
import Icon from '../../components/Icon.vue'
import ResumeThumb from '../../components/ResumeThumb.vue'

const query = ref('')
const sort = ref('updatedAt')

const list = computed(() => {
  const q = query.value.trim().toLowerCase()
  return resumes
    .filter(r => !q || [displayName(r), r.data.fullName, r.template].join(' ').toLowerCase().includes(q))
    .sort((a, b) => sort.value === 'name' ? displayName(a).localeCompare(displayName(b)) : b[sort.value] - a[sort.value])
})

const stats = computed(() => {
  const n = resumes.length
  const last = n ? Math.max(...resumes.map(r => r.updatedAt)) : null
  const avg = n ? Math.round(resumes.reduce((s, r) => s + strength(r.data), 0) / n) : 0
  return [
    { label: 'Total resumes', count: n },
    { label: 'Last edited', value: last ? timeAgo(last) : '—' },
    n ? { label: 'Avg. strength', count: avg, suffix: '%' } : { label: 'Avg. strength', value: '—' },
  ]
})

const open = id => navigate(`/dashboard/edit/${id}`)
const duplicate = id => duplicateResume(id)
const remove = r => { if (confirm(`Delete "${displayName(r)}"? This cannot be undone.`)) removeResume(r.id) }
</script>

<template>
  <div class="history">
    <header class="head">
      <div>
        <h1>My resumes</h1>
        <p>{{ user ? 'Synced with your Firebase Firestore account.' : 'Saved locally in your browser.' }}</p>
      </div>
      <a href="#/dashboard/new" class="btn-primary">
        <Icon name="plus" size="16" />
        <span>New resume</span>
      </a>
    </header>

    <section class="stats">
      <div v-for="(s, i) in stats" :key="s.label" class="stat enter" :style="{ '--i': i }">
        <span>{{ s.label }}</span>
        <b><CountUp v-if="s.count != null" :value="s.count" :suffix="s.suffix" /><template v-else>{{ s.value }}</template></b>
      </div>
    </section>

    <div v-if="!resumes.length" class="empty enter">
      <div class="empty-badge"><Icon name="file" size="28" /></div>
      <h2>No resumes yet</h2>
      <p>Choose one of our {{ templateCount }} designer templates to build your first resume.</p>
      <a href="#/dashboard/new" class="btn-primary">Choose a template →</a>
    </div>

    <template v-else>
      <div class="filters">
        <div class="search-box">
          <Icon name="search" size="16" />
          <input v-model="query" type="search" placeholder="Search by title, name, or template…" />
        </div>
        <select v-model="sort" aria-label="Sort resumes">
          <option value="updatedAt">Sort: Last edited</option>
          <option value="createdAt">Sort: Date created</option>
          <option value="name">Sort: Name</option>
        </select>
      </div>

      <p v-if="!list.length" class="none">No resumes match "{{ query }}".</p>

      <TransitionGroup name="cards" tag="div" class="grid">
        <article v-for="(r, i) in list" :key="r.id" class="item enter" :style="{ '--i': i + 2 }">
          <button class="stage" @click="open(r.id)" :aria-label="`Edit ${displayName(r)}`">
            <ResumeThumb :resume="r.data" :template="r.template" :scale="0.28" :height="210" />
            <span class="hover-pill">Open in editor →</span>
          </button>

          <div class="info">
            <div class="title-row">
              <h3 :title="displayName(r)">{{ displayName(r) }}</h3>
              <span class="tag">{{ r.template }}</span>
            </div>

            <div class="meta">
              <span>Edited {{ timeAgo(r.updatedAt) }}</span>
              <span class="pct">{{ strength(r.data) }}% complete</span>
            </div>

            <div class="bar"><i :style="{ width: strength(r.data) + '%' }" /></div>

            <div class="actions">
              <button class="print" @click="open(r.id)">Edit</button>
              <button @click="duplicate(r.id)" title="Duplicate">
                <Icon name="copy" size="14" /> Duplicate
              </button>
              <button class="icon-del" @click="remove(r)" title="Delete resume" aria-label="Delete resume">
                <Icon name="trash" size="15" />
              </button>
            </div>
          </div>
        </article>
      </TransitionGroup>
    </template>
  </div>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .cards-move, .cards-leave-active { transition: transform .45s cubic-bezier(.2, .8, .2, 1), opacity .25s; }
  .cards-leave-to { opacity: 0; transform: scale(.9); }
  .item .bar i { transform-origin: left; animation: fill .9s calc(.25s + var(--i) * 45ms) cubic-bezier(.2, .8, .2, 1) backwards; }
}
@media (prefers-reduced-motion: no-preference) { .empty-badge { animation: float 3.5s ease-in-out infinite; } }
@keyframes fill { from { transform: scaleX(0); } }
.history { padding: 30px 36px 56px; max-width: 1220px; }
.head { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 24px; flex-wrap: wrap; }
.head h1 { margin: 0; font-size: 26px; letter-spacing: -0.025em; color: var(--text); }
.head p { margin: 4px 0 0; font-size: 13.5px; color: var(--text-muted); }
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 18px;
  border-radius: 10px;
  background: linear-gradient(135deg, #6366f1, #7c3aed);
  color: #fff;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 4px 16px rgba(99, 102, 241, 0.3);
}
.btn-primary:hover { box-shadow: 0 6px 22px rgba(99, 102, 241, 0.45); }

.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 24px; }
.stat {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 16px 20px;
}
.stat > span { font-size: 12px; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.06em; font-weight: 600; }
.stat b { display: block; font-size: 24px; color: var(--text); margin-top: 6px; letter-spacing: -0.02em; }

.filters { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 20px; flex-wrap: wrap; }
.search-box {
  position: relative;
  flex: 1;
  min-width: 220px;
  max-width: 380px;
  display: flex;
  align-items: center;
}
.search-box :deep(svg) { position: absolute; left: 12px; color: var(--text-dim); pointer-events: none; }
.search-box input { height: 40px; margin: 0; padding-left: 36px; background: var(--bg-card); }
.filters select { width: auto; height: 40px; margin: 0; background-color: var(--bg-card); }
.none { color: var(--text-muted); font-size: 14px; }

.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(265px, 1fr)); gap: 18px; }
.item {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: border-color .15s, transform .15s, box-shadow .15s;
}
.item:hover {
  border-color: rgba(99, 102, 241, 0.45);
  transform: translateY(-2px);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.4);
}
.stage {
  position: relative;
  border: none;
  border-radius: 0;
  padding: 16px 0 0;
  background:
    radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px),
    #0d1017;
  background-size: 14px 14px;
  display: flex;
  justify-content: center;
  border-bottom: 1px solid var(--border);
  overflow: hidden;
}
.stage:hover { background-color: #10141f; }
.hover-pill {
  position: absolute;
  bottom: 12px;
  padding: 6px 13px;
  border-radius: 999px;
  background: rgba(11, 13, 18, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity .15s, transform .15s;
}
.item:hover .hover-pill { opacity: 1; transform: translateY(0); }

.info { padding: 15px 16px 16px; }
.title-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; }
.info h3 { margin: 0; font-size: 14.5px; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tag {
  flex-shrink: 0;
  font-size: 11px;
  font-weight: 600;
  color: #c7d2fe;
  background: var(--accent-soft);
  padding: 2px 8px;
  border-radius: 999px;
}
.meta { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--text-dim); }
.pct { color: var(--success); font-weight: 600; }
.bar { height: 4px; background: rgba(255, 255, 255, 0.08); border-radius: 99px; margin: 10px 0 14px; overflow: hidden; }
.bar i { display: block; height: 100%; background: linear-gradient(90deg, #6366f1, #34d399); border-radius: 99px; }

.actions { display: flex; gap: 8px; align-items: center; }
.actions button { display: inline-flex; align-items: center; gap: 5px; font-size: 12.5px; padding: 6px 11px; }
.icon-del { margin-left: auto; padding: 6px 8px !important; border-color: transparent; background: transparent; color: var(--text-dim); }
.icon-del:hover { background: var(--danger-soft); color: var(--danger); border-color: transparent; }

.empty {
  background: var(--bg-card);
  border: 1px dashed var(--border-strong);
  border-radius: 16px;
  padding: 56px 24px;
  text-align: center;
}
.empty-badge {
  width: 56px;
  height: 56px;
  margin: 0 auto 14px;
  border-radius: 14px;
  background: var(--accent-soft);
  color: var(--accent-hover);
  display: grid;
  place-items: center;
}
.empty h2 { margin: 0 0 8px; font-size: 20px; }
.empty p { margin: 0 0 22px; color: var(--text-muted); font-size: 14px; }

@media (max-width: 720px) { .search-box { flex: 1 0 100%; max-width: none; } .filters select { width: 100%; } .stats { grid-template-columns: 1fr; } .history { padding: 20px; } }
</style>
