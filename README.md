# AI Mood Studio (Next.js + Tailwind)

Three tiny AI-inspired mini-apps in one Next.js site (App Router + TypeScript), deployable to Vercel.

## Apps
- **Mood → Color Palette**: converts mood text into a 5-color HSL palette + gradient (no external APIs).
- **Mood → Soundscape**: synthesizes ambient loops in-browser via WebAudio (no audio files or APIs).
- **Mood → Quote Poster**: generates a short quote; uses HuggingFace Inference API if `HUGGINGFACE_API_KEY` is set, otherwise falls back to curated lines. Can export a poster PNG.

## Quick Start
```bash
pnpm i # or npm i / yarn
pnpm dev
```

## Deploy to Vercel
1. Create a new Vercel project and import this repository (or upload the zip).
2. (Optional) Add `HUGGINGFACE_API_KEY` in Project Settings → Environment Variables.
3. Build & deploy. No additional configuration required.

## API Routes
- `POST /api/mood-to-colors` → `{ text }` → `{ mood, colors }`
- `POST /api/mood-to-sounds` → `{ text }` → `{ mood, params }`
- `POST /api/mood-to-quotes` → `{ text }` → `{ mood, quote }`
- `GET  /api/health` → `{ ok, time }`

## Notes
- No paid services required. Everything works offline except optional quote generation via HuggingFace Inference.
- Feel free to tweak `lib/mood.ts` keyword tables and color mappings to suit your brand.
