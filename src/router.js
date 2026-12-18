import { ref } from 'vue'

// Tiny hash-based router: no extra dependency needed.
const read = () => window.location.hash.replace(/^#/, '') || '/'
export const route = ref(read())
window.addEventListener('hashchange', () => {
  route.value = read()
  window.scrollTo(0, 0)
})

export const navigate = path => { window.location.hash = path }
