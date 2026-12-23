<script setup>
import { isFirebaseConfigured } from '../firebase'
import { authLoading, authError, localMode, signInWithGoogle } from '../auth'
import { resumeAfterSignIn, sample } from '../store'
import { featuredTemplates } from '../templates'
import ResumeThumb from '../components/ResumeThumb.vue'

const example = sample()

async function google() {
  const ok = await signInWithGoogle()
  if (ok) await resumeAfterSignIn()
}

function useLocal() {
  localMode.value = true
  resumeAfterSignIn()
}
</script>

<template>
  <div class="auth-wrap">
    <div class="glow" aria-hidden="true"></div>
    <div class="pages" aria-hidden="true">
      <div v-for="(t, i) in featuredTemplates" :key="t" class="page" :class="`p${i}`">
        <div class="enter" :style="{ '--i': i * 2 }"><ResumeThumb :resume="example" :template="t" :scale="0.26" /></div>
      </div>
    </div>

    <!-- Setup notice when .env Firebase keys are not configured yet -->
    <div v-if="!isFirebaseConfigured" class="card setup enter">
      <div class="mark">ក</div>
      <h1>Connect Firebase</h1>
      <p class="sub">
        Add your Firebase Web App credentials to a <code>.env</code> file (see <code>.env.example</code>) and restart the dev server to enable Google Sign-In &amp; Firestore cloud sync.
      </p>
      <pre class="code">VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...</pre>
      <button type="button" class="btn-primary full" @click="useLocal">
        Continue in local browser mode →
      </button>
    </div>

    <!-- Google-only Firebase Auth card -->
    <div v-else class="card enter">
      <div class="mark">ក</div>
      <h1>Sign in to Khmer Resume</h1>
      <p class="sub">
        Sign in with your Google account to save and sync your resumes in the cloud across any device.
      </p>

      <button type="button" class="google-btn" :disabled="authLoading" @click="google">
        <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
          <path fill="#FBBC05" d="M10.53 28.59a14.5 14.5 0 010-9.18l-7.98-6.19a24.01 24.01 0 000 21.56l7.98-6.19z"/>
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
        </svg>
        <span>{{ authLoading ? 'Signing in…' : 'Continue with Google' }}</span>
      </button>

      <p v-if="authError" class="err">{{ authError }}</p>
      <p class="note">Your resumes are stored privately under your Google account in Firestore.</p>
    </div>
  </div>
</template>

<style scoped>
.auth-wrap {
  position: relative;
  min-height: calc(100vh - 60px);
  display: grid;
  place-items: center;
  padding: 32px 16px;
  overflow: hidden;
}
.glow {
  position: absolute;
  width: 620px;
  height: 420px;
  background: radial-gradient(ellipse at center, rgba(99, 102, 241, 0.2), transparent 70%);
  pointer-events: none;
}
/* Resume pages drifting behind the card */
.page { position: absolute; opacity: .45; }
.p0 { left: 7%; top: 9%; rotate: -9deg; }
.p1 { right: 7%; top: 7%; rotate: 8deg; }
.p2 { left: 13%; bottom: -9%; rotate: 6deg; }
.p3 { right: 13%; bottom: -11%; rotate: -7deg; }
@media (prefers-reduced-motion: no-preference) {
  .page { animation: float 7s ease-in-out infinite; }
  .p1, .p2 { animation-duration: 9s; animation-delay: -3s; }
}
@media (max-width: 1100px) { .pages { display: none; } }
.card {
  position: relative;
  width: 100%;
  max-width: 400px;
  background: var(--bg-card);
  border: 1px solid var(--border-strong);
  border-radius: 16px;
  padding: 32px 28px;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5);
  text-align: center;
}
.card.setup { max-width: 480px; text-align: left; }
.mark {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 21px;
  font-weight: 700;
  margin: 0 auto 18px;
  box-shadow: 0 4px 18px var(--accent-glow);
}
.card.setup .mark { margin: 0 0 16px; }
h1 { margin: 0 0 8px; font-size: 23px; letter-spacing: -0.02em; }
.sub { margin: 0 0 24px; font-size: 13.5px; line-height: 1.55; color: var(--text-muted); }
.sub code {
  background: rgba(255, 255, 255, 0.08);
  padding: 1px 6px;
  border-radius: 5px;
  font-size: 12px;
  color: #c7d2fe;
}
.code {
  margin: 0 0 20px;
  padding: 14px;
  border-radius: 10px;
  background: var(--bg-input);
  border: 1px solid var(--border);
  color: #a5b4fc;
  font-size: 12px;
  line-height: 1.6;
  overflow-x: auto;
}

.google-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 11px 16px;
  background: #fff;
  color: #111827;
  border: 1px solid rgba(255, 255, 255, 0.2);
  font-weight: 600;
  font-size: 14px;
  border-radius: 10px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
}
.google-btn:hover { background: #f3f4f6; }
.google-btn:disabled { opacity: 0.6; cursor: not-allowed; }

.err {
  margin: 14px 0 0;
  padding: 9px 12px;
  border-radius: 8px;
  background: var(--danger-soft);
  color: #fca5a5;
  font-size: 12.5px;
}
.note {
  margin: 18px 0 0;
  font-size: 12px;
  color: var(--text-dim);
  line-height: 1.5;
}

.btn-primary.full {
  width: 100%;
  padding: 11px 16px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #6366f1, #7c3aed);
  color: #fff;
  font-weight: 600;
  font-size: 14px;
  box-shadow: 0 4px 18px var(--accent-glow);
}
.btn-primary.full:hover { box-shadow: 0 6px 24px rgba(99, 102, 241, 0.45); }
</style>
