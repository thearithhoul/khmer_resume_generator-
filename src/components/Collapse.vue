<script setup>
import { reducedMotion } from '../motion'

// Glides a v-show child open and closed. Can be reversed half way.
function glide(el, opening, done) {
  if (reducedMotion()) return done()
  const from = el._glide ? el.offsetHeight : 0
  el._glide?.cancel()
  const full = el.offsetHeight
  const { paddingTop, paddingBottom } = getComputedStyle(el)
  const shut = { height: '0px', paddingTop: '0px', paddingBottom: '0px', opacity: 0, overflow: 'hidden' }
  const wide = { height: `${full}px`, paddingTop, paddingBottom, opacity: 1, overflow: 'hidden' }
  const now = from ? { ...wide, height: `${from}px` } : opening ? shut : wide
  const a = el._glide = el.animate([now, opening ? wide : shut], { duration: 300, easing: 'cubic-bezier(.3, .8, .3, 1)', fill: 'forwards' })
  a.onfinish = () => { el._glide = null; done(); a.cancel() }
}
</script>

<template>
  <Transition :css="false" @enter="(el, done) => glide(el, true, done)" @leave="(el, done) => glide(el, false, done)">
    <slot />
  </Transition>
</template>
