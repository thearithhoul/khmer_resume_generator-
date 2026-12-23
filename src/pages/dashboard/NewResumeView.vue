<script setup>
import { ref } from 'vue'
import { templates, templateInfo } from '../../templates'
import { startDraft, blank, sample } from '../../store'
import { vTilt } from '../../motion'
import ResumeThumb from '../../components/ResumeThumb.vue'

const useSample = ref(true)
const previewData = sample()

const start = name => startDraft(name, useSample.value ? sample() : blank())
</script>

<template>
  <div class="new">
    <header class="head">
      <div>
        <h1>Choose a template</h1>
        <p>Pick a layout to start a new resume. You can switch templates at any time while editing.</p>
      </div>
      <label class="switch">
        <input v-model="useSample" type="checkbox" />
        <span class="track"><i /></span>
        <span class="lbl">Start with sample content</span>
      </label>
    </header>

    <div class="grid">
      <button v-for="(_, name, i) in templates" :key="name" class="tpl enter" :style="{ '--i': i }" @click="start(name)">
        <div class="frame">
          <div v-tilt><ResumeThumb :resume="previewData" :template="name" :scale="0.3" :height="300" /></div>
        </div>
        <div class="txt">
          <div class="top-row">
            <b>{{ name }}</b>
            <span class="a4">A4</span>
          </div>
          <p>{{ templateInfo[name] }}</p>
          <span class="use">Use this template <i>→</i></span>
        </div>
      </button>
    </div>
  </div>
</template>

<style scoped>
.new { padding: 30px 36px 56px; max-width: 1220px; }
.head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 26px;
}
.head h1 { margin: 0; font-size: 26px; letter-spacing: -0.025em; color: var(--text); }
.head p { margin: 5px 0 0; font-size: 13.5px; color: var(--text-muted); }

/* Custom toggle switch */
.switch {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  margin: 0;
  flex: 0 0 auto;
  padding: 8px 14px;
  border-radius: 10px;
  background: var(--bg-card);
  border: 1px solid var(--border);
}
.switch input { display: none; }
.track {
  width: 34px;
  height: 20px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  position: relative;
  transition: background .15s;
}
.track i {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  transition: transform .3s cubic-bezier(.3, 1.6, .5, 1);
}
.switch input:checked + .track { background: var(--accent); }
.switch input:checked + .track i { transform: translateX(14px); }
.lbl { font-size: 13px; font-weight: 500; color: var(--text); }

.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
.tpl {
  padding: 0;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: var(--bg-card);
  color: var(--text);
  text-align: left;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform .15s, border-color .15s, box-shadow .15s;
}
.tpl:hover {
  border-color: var(--accent);
  transform: translateY(-3px);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.48);
}
.frame {
  overflow: hidden;
  background:
    radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px),
    #0d1017;
  background-size: 14px 14px;
  padding: 18px 0 0;
  display: flex;
  justify-content: center;
  border-bottom: 1px solid var(--border);
}
.txt { padding: 15px 17px 17px; display: flex; flex-direction: column; flex: 1; }
.top-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 5px; }
.txt b { font-size: 15.5px; color: var(--text); }
.a4 {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--text-dim);
  background: rgba(255, 255, 255, 0.06);
  padding: 2px 7px;
  border-radius: 6px;
}
.txt p { margin: 0 0 12px; font-size: 12.5px; line-height: 1.5; color: var(--text-muted); flex: 1; }
.use { font-weight: 600; color: var(--accent-hover); font-size: 13px; }
.use i { display: inline-block; font-style: normal; transition: transform .2s; }
.tpl:hover .use i { transform: translateX(5px); }

@media (max-width: 720px) { .new { padding: 20px; } }
</style>
