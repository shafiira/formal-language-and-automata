# 🌸 Understanding Computational Complexity
Interactive learning website (React + Vite) — *Formal Language and Automata*. Bilingual (ID/EN).

**Author:** Afifah Shafira Putri Meima · NIM D121251063 · Teknik Informatika C

## Features
Expandable concept cards · Big-O chart with slider · Search-vs-verify simulation · P/NP/NP-Hard/NP-Complete diagram · Animated lesson video (~5 min, ID/EN subtitles, optional voice narration) · 10-question quiz with score & review · Learning progress (saved in browser) · Language switcher.

## Run locally
```bash
npm install
npm run dev      # open the URL shown (usually http://localhost:5173)
npm run build    # production build in dist/
```

## Deploy to GitHub Pages
**Option A – GitHub Actions (automatic):** push to `main`, then in the repo go to *Settings → Pages → Source: GitHub Actions*.

**Option B – manual:** `npm run deploy` (publishes `dist/` to the `gh-pages` branch), then *Settings → Pages → Branch: gh-pages*.

`vite.config.js` uses `base: './'`, so it works under any repo name.

## Structure
`src/data.js` (all bilingual content) · `src/components/*` (Cards, BigO, Sim, Classes, Video, Quiz) · `src/styles.css`

## Video
The lesson is an in-browser animated player: 10 scenes × 30 s = 5 min, synced subtitles (ID/EN/off) and narration via the browser's Speech Synthesis. Edit scenes in `SCENES` inside `src/data.js`.
