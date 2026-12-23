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

// v-tilt: lean an element towards the mouse. Listens on the closest button, so the whole card reacts.
export const vTilt = {
  mounted(el) {
    if (reducedMotion() || !window.matchMedia('(hover: hover)').matches) return
    const area = el.closest('button') || el
    el.style.transition = 'transform .25s ease-out'
    area.addEventListener('pointermove', e => {
      const r = area.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
      el.style.transform = `perspective(700px) rotateX(${-y * 10}deg) rotateY(${x * 14}deg) scale(1.04)`
    })
    area.addEventListener('pointerleave', () => { el.style.transform = '' })
  },
}

// A short burst of paper confetti from an element.
export function celebrate(el) {
  if (!el || reducedMotion()) return
  const r = el.getBoundingClientRect()
  const colors = ['#6366f1', '#34d399', '#fbbf24', '#f472b6', '#ffffff']
  for (let i = 0; i < 44; i++) {
    const bit = document.createElement('i')
    bit.className = 'confetti no-print'
    bit.style.cssText = `left:${r.left + r.width / 2}px;top:${Math.max(r.top, 150)}px;background:${colors[i % colors.length]}`
    document.body.append(bit)
    const x = (Math.random() - 0.35) * 420, up = 60 + Math.random() * 130, spin = Math.random() * 900 - 450
    bit.animate([
      { transform: 'none', opacity: 1, easing: 'cubic-bezier(.1, .7, .4, 1)' },
      { transform: `translate(${x * 0.7}px, ${-up}px) rotate(${spin * 0.5}deg)`, opacity: 1, offset: 0.35, easing: 'cubic-bezier(.5, 0, .9, .6)' },
      { transform: `translate(${x}px, ${260 + Math.random() * 160}px) rotate(${spin}deg)`, opacity: 0 },
    ], { duration: 1300 + Math.random() * 700, fill: 'forwards' }).onfinish = () => bit.remove()
  }
}
