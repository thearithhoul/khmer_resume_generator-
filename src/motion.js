import { ref, onMounted, onBeforeUnmount } from 'vue'

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// v-reveal: fade an element up the first time it scrolls into view. Value = delay in ms.
// Content stays visible when motion is reduced or IntersectionObserver is missing.
export const vReveal = {
  mounted(el, { value = 0 }) {
    if (reducedMotion() || !('IntersectionObserver' in window)) return
    el.classList.add('reveal')
    el.style.transitionDelay = `${value}ms`
    el._io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      el.classList.add('in')
      el._io.disconnect()
      // Hand transitions back to the element's own styles once revealed.
      setTimeout(() => { el.classList.remove('reveal', 'in'); el.style.transitionDelay = '' }, 800 + value)
    }, { threshold: 0.12 })
    el._io.observe(el)
  },
  unmounted(el) { el._io?.disconnect() },
}

// Scale that fits a 794px-wide A4 sheet into an element, up to `max`.
export function useFitScale(el, max) {
  const scale = ref(max)
  let ro
  onMounted(() => {
    ro = new ResizeObserver(([e]) => { scale.value = Math.min(max, e.contentRect.width / 794) })
    ro.observe(el.value)
  })
  onBeforeUnmount(() => ro?.disconnect())
  return scale
}
