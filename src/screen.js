import { ref } from 'vue'
import { reducedMotion } from './motion'

// Short full-screen moments: opening the template list, and creating a resume.
export const screen = ref(null) // { kind: 'templates' } | { kind: 'create', template, data }

const LENGTH = { templates: 1400, create: 1900 }
let timer

export function playScreen(next) {
  clearTimeout(timer)
  screen.value = next
  timer = setTimeout(closeScreen, reducedMotion() ? 600 : LENGTH[next.kind])
}
export function closeScreen() {
  clearTimeout(timer)
  screen.value = null
}
