<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

// Shown while the session is checked and resumes are fetched.
defineProps({ message: String })
const slow = ref(false)
let timer
onMounted(() => { timer = setTimeout(() => { slow.value = true }, 8000) })
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="loading" role="status">
    <!-- A resume that writes itself, line by line -->
    <div class="page" aria-hidden="true">
      <div class="top"><i class="photo" /><div><i class="name" /><i class="role" /></div></div>
      <i v-for="n in 7" :key="n" class="line" :style="{ '--n': n, '--w': [38, 100, 92, 74, 38, 96, 82][n - 1] + '%' }" :class="{ head: n === 1 || n === 5 }" />
    </div>
    <p>{{ message }}</p>
    <small :class="{ show: slow }">This is taking longer than usual. Check your internet connection.</small>
  </div>
</template>

<style scoped>
.loading {
  min-height: calc(100vh - 60px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
  text-align: center;
  /* Wait a moment before appearing, so fast loads do not flash */
  animation: appear .3s .15s backwards;
}
.page { width: 168px; height: 226px; padding: 20px 18px; border-radius: 6px; background: #fff; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5); }
.page i { display: block; border-radius: 3px; background: #d5d9e2; }
.top { display: flex; align-items: center; gap: 10px; margin-bottom: 20px; }
.top > div { flex: 1; }
.page .photo { width: 38px; height: 38px; border-radius: 50%; background: var(--accent); }
.page .name { height: 9px; background: #2b3040; }
.page .role { width: 62%; height: 6px; margin-top: 6px; }
.page .line { width: var(--w); height: 6px; margin-top: 9px; }
.page .head { height: 8px; margin-top: 18px; background: var(--accent); }
.name, .role, .line { transform-origin: left; animation: write 2.8s calc(var(--n, 0) * .16s) cubic-bezier(.3, 0, .2, 1) infinite backwards; }
.photo { animation: pop 2.8s cubic-bezier(.3, 0, .2, 1) infinite; }
p { margin: 28px 0 0; font-size: 16px; font-weight: 600; }
small { margin-top: 8px; font-size: 13.5px; color: var(--text-muted); visibility: hidden; }
small.show { visibility: visible; }

@keyframes appear { from { opacity: 0; } }
@keyframes write { 0% { transform: scaleX(0); } 22%, 82% { transform: scaleX(1); opacity: 1; } 94%, 100% { transform: scaleX(1); opacity: 0; } }
@keyframes pop { 0% { transform: scale(0); } 14%, 82% { transform: scale(1); opacity: 1; } 94%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .name, .role, .line { animation: none; }
  .photo { animation: pulse 2s ease-in-out infinite; }
}
@keyframes pulse { 50% { opacity: .35; } }
</style>
