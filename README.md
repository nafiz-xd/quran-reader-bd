# Quran Reader BD — কুরআন রিডার

A clean, single-page Quran reader with **Bengali translation**, built for GitHub Pages — no build step, no server.

## Features

- **All 114 surahs** — searchable list with Bengali names, Makki/Madani type, ayah counts and Arabic names (metadata from the [AlQuran Cloud API](https://alquran.cloud/api), embedded at build time)
- **Reading view** — Arabic (Uthmani script) + Bengali translation (Muhiuddin Khan), fetched live from AlQuran Cloud, with an honest offline/error message + retry if the API is unreachable
- **Bookmarks** — save any ayah, jump back to it, remove it; stored in `localStorage`
- **Reading progress** — per-surah and overall progress, plus a "continue where you left off" resume banner (all in `localStorage`)
- **Juz / Para navigation** — jump to any of the 30 juz
- **Extras** — Arabic font-size controls, show/hide Bengali translation, dark mode, EN + Bengali UI

## Run it

Just open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Data

- Surah metadata: `GET https://api.alquran.cloud/v1/surah` (embedded in `app.js` at build time — 114 surahs, 6,236 ayahs, 86 Makki / 28 Madani)
- Ayah text: `GET https://api.alquran.cloud/v1/surah/{n}/editions/quran-uthmani,bn.bengali` (fetched in the browser; an internet connection is required for the verse text — the surah list and bookmarks work offline)

## Tech

Plain HTML + CSS + vanilla JS. No framework, no build step.
