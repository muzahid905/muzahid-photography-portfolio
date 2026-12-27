# Muzahid — Photography Portfolio (Vercel)

Standalone Vite + React portfolio. No domain needed to start — Vercel gives a free `*.vercel.app` subdomain; add a custom domain later in Vercel → Settings → Domains.

## Deploy (GitHub → Vercel, recommended)
1. Create a GitHub repo (e.g. `muzahid-portfolio`) and push this folder:
   ```bash
   git init && git add . && git commit -m "Muzahid photography portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/muzahid-portfolio.git
   git push -u origin main
   ```
2. Go to vercel.com → **Add New → Project** → import the repo. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output `dist` — already in `vercel.json`.
3. Click **Deploy**. You get `https://muzahid-portfolio.vercel.app` (name may vary).
4. Every future `git push` auto-deploys.

## Booking form
- Submitting opens WhatsApp (`wa.me/8801788069388`) with the booking prefilled — works with zero backend.
- It also POSTs to `/api/book` (Vercel serverless function in `api/book.js`).
  - Without env vars it returns `{ok:false}` gracefully; nothing breaks.
  - To store bookings: create a free Neon Postgres DB (neon.tech), add `DATABASE_URL` in Vercel → Settings → Environment Variables, run `npm i @neondatabase/serverless`, push. Bookings land in a `bookings` table (auto-created).

## Local dev
```bash
npm install
npm run dev     # local preview
npm run build   # production build into dist/
```

## Editing content
- Photos: `public/photos/` (web-optimized, max 1600px) + titles/categories/order in `src/photos.json`.
- Text/sections: `src/main.jsx`, styles: `src/style.css`.
