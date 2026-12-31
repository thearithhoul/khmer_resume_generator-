import { computed } from 'vue'

// Small helpers shared by all resume templates.
export const lines = t => (t || '').split('\n').map(s => s.trim().replace(/^[-•]\s*/, '')).filter(Boolean)
export const range = e => [e.start, e.end].filter(Boolean).join(' – ')
export const initials = n => (n || '').trim().split(/\s+/).slice(0, 2).map(w => w[0] || '').join('').toUpperCase()
export const commaList = t => (t || '').split(',').map(s => s.trim()).filter(Boolean)
export const filled = (arr, key) => (arr || []).filter(x => (x[key] || '').trim())
export const nameParts = n => {
  const w = (n || '').trim().split(/\s+/)
  return w.length > 1 ? [w.slice(0, -1).join(' '), w[w.length - 1]] : [w[0] || '', '']
}
export const join = (parts, sep = ' · ') => parts.filter(Boolean).join(sep)
// Wide letter spacing pulls Khmer syllables apart, so templates turn it off for Khmer text.
export const isKhmer = t => /[\u1780-\u17ff]/.test(t || '')
// Font size for a large name: `max`, or smaller when its longest word would not fit on one line.
// `room` is the line width divided by the average letter width of the font.
export const fitName = (name, max, room) => {
  const longest = Math.max(1, ...(name || '').split(/[\s-]+/).filter(w => !isKhmer(w)).map(w => w.length))
  return `${Math.max(24, Math.min(max, room / longest))}px`
}

const hasText = (o, keys) => keys.some(k => (o[k] || '').trim())

// Every section of a resume, cleaned of empty rows, ready to render.
export function useSections(props) {
  const r = () => props.resume
  return {
    experience: computed(() => (r().experience || []).filter(e => hasText(e, ['company', 'role', 'details']))),
    education: computed(() => (r().education || []).filter(e => hasText(e, ['school', 'degree', 'details']))),
    projects: computed(() => filled(r().projects, 'name')),
    awards: computed(() => filled(r().awards, 'title')),
    skills: computed(() => filled(r().skills, 'name')),
    langs: computed(() => filled(r().languages, 'name')),
    refs: computed(() => filled(r().references, 'name')),
    hobbies: computed(() => commaList(r().hobbies)),
    contact: computed(() => [
      { icon: 'phone', text: r().phone, as: 'phone' },
      { icon: 'mail', text: r().email },
      { icon: 'pin', text: r().address },
      { icon: 'globe', text: r().website, as: 'url' },
    ].filter(c => (c.text || '').trim())),
  }
}
