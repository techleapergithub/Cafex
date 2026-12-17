# CAFEX – Premium 3D Café Website

> **Good Food. Great Coffee. Better Moments.**

A full-stack café web application built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **React Three Fiber / Three.js**, and an **Express** backend API.

## Quick Start

```bash
npm install
npm run generate:models   # Generates optimized .glb 3D food assets in public/models/
npm run dev               # Runs Express API (:3001) + Vite frontend (:5173)
```

For production:

```bash
npm run build
npm start                 # Serves API + built dist/ on http://localhost:3001
```

## Customizing Menu Prices, Offers & Reviews

All menu items, availability statuses, special combo offers, store contact details, and customer testimonial slots are centralized in:
- `server/data/store.json` (served by `GET /api/catalog` and validated during `POST /api/orders`)
- `src/data/catalog.ts` (typed frontend catalog & fallback data)

Update those two files before launch to replace placeholder prices, store address/hours, and verified guest testimonials.

## 3D Food Assets

Five procedural `.glb` models are stored in `public/models/` and lazy-loaded on demand via `IntersectionObserver` + `React.Suspense`:
- `coffee-cup.glb` — Ceramic cup, saucer, latte art crema, coffee splash, floating beans
- `momos-plate.glb` — Steamed pleated momos on stoneware plate with chili dipping bowl
- `club-sandwich.glb` — Layered grilled sandwich supporting interactive & scroll-linked exploded view
- `french-fries.glb` — Hand-cut fries in CAFEX kraft sleeve
- `artisan-burger.glb` — Sesame brioche burger supporting layer inspection
