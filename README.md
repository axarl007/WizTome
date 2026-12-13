# WizTome

Books, turned into things you can use.

- **PM Playbook: Hooked × No Rules Rules** (`#/pm`): 21 modules, 10 working
  tools, scenario quizzes, spaced-repetition review, notes export and a 30-day
  plan. The concepts from both books are applied to a restaurant-partner app and
  the work of an IC product manager. Everything is written in our own words; no
  text is reproduced from either book. It works offline.
- **The Art of War, as stories** (`#/aow/leaders`, `#/aow/careers`): 13 short
  stories for modern work, one per chapter, which you swipe through like a
  carousel.

## Using the PM Playbook offline

There are two ways:

1. **Install it (PWA).** Open the deployed site once while online. A service
   worker caches the whole app. Then use "Add to Home Screen" (Android/iOS) or
   "Install app" (desktop Chrome/Edge). After that it opens and runs with no
   connection.
2. **Single file.** `offline/WizTome-PM-Playbook.html` is the whole app (fonts
   included) in one ~630 KB file. Copy it to any device and open it in a
   browser; it needs no network.

Progress, reflections and tool inputs are stored in the browser's
localStorage, per device and per way of opening it. Use **Notes → Back up** to
move them between devices, or **Notes → Download Markdown** to keep a copy.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build          # site + service worker -> dist/
npm run preview
npm run build:offline  # single self-contained file -> offline/WizTome-PM-Playbook.html
```

Rebuild and commit `offline/WizTome-PM-Playbook.html` whenever the playbook
content changes.

## Deployment

Pushed to `main`, this deploys automatically to GitHub Pages via
`.github/workflows/deploy.yml`. The repo's Settings → Pages → Build and
deployment source must be set to **GitHub Actions** for this to work.
