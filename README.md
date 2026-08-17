# Berteman Selamanya 💖

A cute, playful single-page React app that asks *"Apakah kita akan berteman selamanya?"* — the buttons wander around, the "No" button dodges your cursor, and a sparkle trail follows the mouse. Say **Yes** and enjoy the confetti-hearts celebration. 🎉

## Tech
- ⚛️ React 18 + Vite
- 💅 Plain modern CSS (custom heart cursor, keyframe animations, no UI libraries)

## Run locally
```bash
npm install
npm run dev
```
Then open the URL Vite prints (usually http://localhost:5173).

## Build
```bash
npm run build
```
Output goes to `dist/`.

## Deploy

### Vercel
- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`

(Or just run `vercel` in this folder and accept the detected defaults.)

### Netlify
- Build command: `npm run build`
- Publish directory: `dist`

Both platforms auto-detect Vite, so pushing this folder to a Git repo and importing it is enough.
