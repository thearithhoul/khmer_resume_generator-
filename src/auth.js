import { ref } from 'vue'
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import { auth, googleProvider, isFirebaseConfigured } from './firebase'

export const user = ref(null)
export const authReady = ref(!isFirebaseConfigured)
export const authLoading = ref(false)
export const authError = ref('')
export const localMode = ref(false)

if (isFirebaseConfigured && auth) {
  onAuthStateChanged(auth, u => {
    user.value = u
    authReady.value = true
  })
}

function friendlyError(err) {
  const code = err?.code || ''
  if (code === 'auth/popup-closed-by-user') return 'Sign-in popup was closed.'
  if (code === 'auth/popup-blocked') return 'Pop-up was blocked by your browser. Please allow pop-ups and try again.'
  if (code === 'auth/unauthorized-domain') return 'This domain is not authorized in Firebase Auth settings.'
  return err?.message || 'Google sign-in failed. Please try again.'
}

async function run(fn) {
  authError.value = ''
  authLoading.value = true
  try {
    return await fn()
  } catch (err) {
    authError.value = friendlyError(err)
    return null
  } finally {
    authLoading.value = false
  }
}

export const signInWithGoogle = () => run(() => signInWithPopup(auth, googleProvider))

export const signOutUser = () =>
  run(async () => {
    if (auth) await signOut(auth)
    localMode.value = false
  })
