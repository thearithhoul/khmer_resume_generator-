// Attachments are saved inside the resume itself. Firestore allows 1 MiB per document, so
// MAX_ATTACHMENTS * STORED_CHARS has to leave room for the profile photo and the text.
export const MAX_ATTACHMENTS = 4
export const MAX_UPLOAD_MB = 5
export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const STORED_CHARS = 200_000
const MAX_SIDE = 1754 // A4 height at 150 dpi

// Check an uploaded file and return it as a JPEG data URL small enough to store.
// Throws an Error whose message can be shown to the user.
export async function toAttachment(file) {
  if (!IMAGE_TYPES.includes(file.type)) throw new Error(`"${file.name}" is not a JPG, PNG or WebP image.`)
  if (file.size > MAX_UPLOAD_MB * 1024 * 1024) throw new Error(`"${file.name}" is larger than ${MAX_UPLOAD_MB} MB.`)

  const img = new Image()
  img.src = URL.createObjectURL(file)
  try {
    await img.decode()
    return compress(img)
  } catch {
    throw new Error(`"${file.name}" could not be read as an image.`)
  } finally {
    URL.revokeObjectURL(img.src)
  }
}

function compress(img) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  let scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight))
  for (;;) {
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale))
    ctx.fillStyle = '#fff' // JPEG has no transparency
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    for (const quality of [0.85, 0.7, 0.55]) {
      const url = canvas.toDataURL('image/jpeg', quality)
      if (url.length <= STORED_CHARS) return url
    }
    scale *= 0.85
  }
}
