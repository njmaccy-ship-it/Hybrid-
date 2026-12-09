# HYBRID independent web app

No paid AI builder or package installation is required. All UI and business logic are in `index.html`. Serve this directory using any ordinary HTTPS static host; GitHub Pages is suitable for private personal use when the public repository contains only application code. Do **not** commit personal backups, email credentials, API secrets or workout exports. The Supabase key in the source is a publishable client key; existing RLS policies govern access.

## Use

- Hosted iPhone: open in Safari, Share, Add to Home Screen. The service worker caches the static app for offline use after an initial successful load.
- Desktop preview: open `index.html` in a browser, or run `python -m http.server 8000` in this directory. Local-file storage behavior varies by browser; the HTTPS version is recommended.
- Account → Import backup: restore a personal HYBRID snapshot. Backups are private and distributed separately from the source.
- Plan → Coach proposals: explicitly approve proposed workouts. Existing matching dates/names are preserved. No automatic workout plan changes.
- Local data is saved in browser storage. Export backups regularly. Clearing site data removes local records. Local profiles are not security boundaries.
- Coach Centre: deterministic weekly observations and export/copy of contextual brief for manual use in ChatGPT; direct AI and chat synchronization are not connected.
- Optional existing Supabase password sign-in and explicit load/save with optimistic revision protection. It does not fix the existing email-provider problem. No backend configuration has been changed by this version. Actual authenticated synchronization must be tested before relying on it. Cloud session tokens stay in memory.
- Garmin, Strava, Morpheus, Apple Health and live partner sharing remain future integrations requiring verified connections. No native or App Store release has been created.

## Editing

Edit `index.html`, bump the version in `sw.js` when updating cached assets, and publish the changed files to the same hosting URL. The `manifest.webmanifest` and icon files supply install metadata. No personal backup belongs in a public repository.
