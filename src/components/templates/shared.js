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
