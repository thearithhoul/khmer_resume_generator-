// Finds web addresses, emails and phone numbers in resume text so they stay clickable in the PDF.
const EMAIL = String.raw`[\w.+-]+@(?:[a-z0-9-]+\.)+[a-z]{2,}`
const FULL_URL = String.raw`(?:https?:\/\/|www\.)[^\s\u200b<>"។៕]+`
const PATH = String.raw`(?::\d+)?(?:[/?#][^\s\u200b<>"។៕]*)?`
const BARE_URL = String.raw`(?:[a-z0-9-]+\.)+[a-z]{2,}${PATH}`
// In free text, "ASP.NET" or "Socket.io" are not links, so bare addresses must be on a known site.
const SITES = 'github|gitlab|linkedin|facebook|fb|instagram|tiktok|youtube|medium|dribbble|x'
const KNOWN_URL = String.raw`\b(?:[a-z0-9-]+\.)*(?:(?:${SITES})\.com|behance\.net|youtu\.be|t\.me|wa\.me)\/[^\s\u200b<>"។៕]+`

const PATTERNS = {
  text: new RegExp([EMAIL, FULL_URL, KNOWN_URL].join('|'), 'gi'),
  url: new RegExp([EMAIL, FULL_URL, BARE_URL].join('|'), 'gi'),
  phone: /\+?\(?[\d០-៩][\d០-៩ ().\-\u00a0]{5,}[\d០-៩]/g,
}

// Punctuation that ends the sentence is not part of the address. Keep a ")" that closes one inside it.
function trimEnd(s) {
  for (;;) {
    const last = s[s.length - 1]
    const extra = /[.,;:!?'\]}]/.test(last) || (last === ')' && s.split(')').length > s.split('(').length)
    if (!extra) return s
    s = s.slice(0, -1)
  }
}

function hrefFor(s, as) {
  if (as === 'phone') {
    return 'tel:' + s.replace(/[០-៩]/g, d => d.charCodeAt(0) - 0x17e0).replace(/(\+.*)\(0\)/, '$1').replace(/[^\d+]/g, '')
  }
  if (/^https?:\/\//i.test(s)) return s
  return /^[^/?#]+@/.test(s) ? `mailto:${s}` : `https://${s}`
}

// Splits text into [{ text, href? }]. `as` is 'text' (default), 'url' or 'phone'.
export function linkify(value, as = 'text') {
  const text = String(value ?? ''), out = []
  let end = 0
  for (const m of text.matchAll(PATTERNS[as])) {
    const hit = trimEnd(m[0])
    if (m.index > end) out.push({ text: text.slice(end, m.index) })
    out.push({ text: hit, href: hrefFor(hit, as) })
    end = m.index + hit.length
  }
  if (end < text.length) out.push({ text: text.slice(end) })
  return out
}
