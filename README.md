# YUFZEE — Digital Studio (personal portfolio)

React + Vite + TypeScript + Tailwind + Framer Motion. Static; GitHub Pages base `/yufzee-digital-studio/`.

## Run
```
npm install   # creates package-lock.json — commit it
npm run dev
npm run typecheck
npm run build
```

## Edit content (src/data)
- `profile.ts` — name, biography, portrait path, email and social links
- `skills.ts` — skill groups; each skill has an honest level (review these)
- `projects.ts` — portfolio projects + JARVIS details (repo URL and screenshots empty until supplied). Add SALON SV only after its live URL is verified.
- `story.ts` — mindset, principles, experience, education, journey, interests

## Structure
`src/components` (one file per section) · `public` (logo.svg, logo-dark.svg, favicon.svg, avatar.svg, robots.txt)

## Notes
- Hero is CSS/SVG (no Three.js) to stay light on mobile.
- Project covers are generated artwork, not screenshots. No stock photos are used.
- No canonical URL, sitemap or Open Graph image yet — add once the public URL is confirmed.
- Fonts load from Google Fonts (SIL OFL); self-host them if you want fully local assets.
- Deploy: Settings → Pages → Source: GitHub Actions; push to `main`. Treat the site as live only after the workflow succeeds.

## Privacy policy

The dedicated policy route is `/yufzee-digital-studio/privacy-policy`. Vite builds `privacy-policy/index.html` at that path, so GitHub Pages can serve it directly without relying on the 404 fallback. The Telegram bot implementation was not included in this repository or located in the nearby project folder; bot-specific handling, storage, Gemini use, retention, deletion and security details remain marked as unverified until checked against the deployed bot.
