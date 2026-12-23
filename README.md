<h1 align="center">Khmer Resume Generator</h1>

<h3 align="center">Bilingual Khmer &amp; English resume builder — craft print-ready A4 CVs with live preview, cloud sync, and one-click PDF export.</h3>

<p align="center">
  <strong>Official links:</strong>
  <a href="https://khmer-resume-generator-gamma.vercel.app/">khmer-resume-generator-gamma.vercel.app</a> ·
  <a href="https://github.com/thearithhoul/khmer_resume_generator-">GitHub</a>
</p>

<p align="center">
  Build, switch templates, and export polished resumes directly in your browser. Sign in with Google to sync resumes across devices via Firebase Firestore, or use local-only mode with zero setup.
</p>

<p align="center">
  <strong>25 A4 Templates · Bilingual Khmer &amp; English · Real-time Preview · One-Click PDF Export · Firebase Cloud Sync · Offline Local Mode · Resume Strength Score</strong>
</p>

<p align="center">
  <a href="https://khmer-resume-generator-gamma.vercel.app/"><strong>Live App ↗</strong></a> &nbsp;·&nbsp;
  <a href="#features"><strong>Features</strong></a> &nbsp;·&nbsp;
  <a href="#quick-start"><strong>Quick Start</strong></a>
</p>

<p align="center">
  <a href="https://github.com/thearithhoul/khmer_resume_generator-/stargazers"><img src="https://img.shields.io/github/stars/thearithhoul/khmer_resume_generator-?style=flat-square&amp;color=E5B650&amp;logo=github&amp;label=Stars" alt="GitHub stars" /></a>
  <img src="https://img.shields.io/badge/Vue-3.5-42B883?style=flat-square&amp;logo=vuedotjs&amp;logoColor=white" alt="Vue 3" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&amp;logo=vite&amp;logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Firebase-Auth_%26_Firestore-FFCA28?style=flat-square&amp;logo=firebase&amp;logoColor=black" alt="Firebase" />
  <img src="https://img.shields.io/badge/Vercel-Deployed-000000?style=flat-square&amp;logo=vercel&amp;logoColor=white" alt="Vercel" />
</p>

<p align="center">
  <a href="https://khmer-resume-generator-gamma.vercel.app/"><img src="https://img.shields.io/badge/Try_Live_App-6366F1?style=for-the-badge&amp;logo=vercel&amp;logoColor=white" alt="Try Khmer Resume Generator" /></a>
</p>

---

<a id="features"></a>

## Why Khmer Resume Generator

| Live A4 Preview & PDF Export | Bilingual Khmer & English |
|---|---|
| Edit on the left and watch your A4 resume update in real time, with zoom controls and clean print-to-PDF output. | Styled with **Noto Sans Khmer** alongside modern display typography so Khmer and English text render cleanly together. |
| **Cloud Sync + Local Fallback** | **Resume Dashboard & Strength Score** |
| Sync resumes automatically with Firebase Auth & Firestore when signed in, or work offline using `localStorage`. | Manage multiple resumes, duplicate drafts, upload profile photos, and track completeness with a live strength meter. |

<a id="quick-start"></a>

## Quick Start

### 1. Clone & install

```bash
git clone https://github.com/thearithhoul/khmer_resume_generator-.git
cd khmer_resume_generator-
npm install
```

### 2. Configure Firebase (optional)

Copy `.env.example` to `.env` and fill in your Firebase Web App credentials to enable Google Sign-In and Firestore cloud sync (skip this step to run in local-only mode):

```bash
cp .env.example .env
```

Publish [`firestore.rules`](firestore.rules) in **Firebase Console → Firestore Database → Rules** so each signed-in user can only access their own resumes.

### 3. Run locally

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Contributing

Issues and pull requests are welcome! Feel free to open an issue for bugs, new templates, or feature ideas.

## Template credits

The Angkor, Minimal, Scholar, Mekong, Violet, Horizon, Timeline, Frame, Ledger, Editorial, Copper, Rose, Formal and Phnom layouts are adapted from templates in [Reactive Resume](https://github.com/reactive-resume/reactive-resume) (MIT License, © Amruth Pillai).

Halo, Poster, Studio, Signal, Outline, Amber and Midnight are original layouts informed by resume styles popular on Dribbble.
