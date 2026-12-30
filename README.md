# Shree Balaji Caterers (SBC) — Static 3D Indian Catering Showroom

A luxury, fully static Indian catering website built with **React, TypeScript, Vite, Tailwind CSS, Three.js / React Three Fiber, Drei, GSAP, Motion, Zustand, React Hook Form + Zod, and Vitest**. Designed for zero-backend hosting on **GitHub Pages** with **INR (`₹`)** estimate formatting and **English WhatsApp Click-to-Chat** enquiries.

## Key Features

- **Shiny 3D SBC Logo Medallion**: Interactive perspective-tilt metallic 3D rendering of the Shree Balaji Caterers (`SBC`) logo with subtle specular shine.
- **Dark / Light Mode Toggle**: Switch seamlessly between **Midnight Charcoal** (dark) and **Warm Ivory** (daylight light mode) with `localStorage` persistence.
- **Hinglish & Multi-Language Switcher**: Friendly Hinglish default plus instant switching to **Hindi (हिन्दी)**, **Marathi (मराठी)**, and **Telugu (తెలుగు)** — while **WhatsApp enquiries always stay in English**.
- **Interactive 3D Royal Brass Thali Hero**: Lazy-loaded Three.js / React Three Fiber centerpiece with hammered brass platter, floating copper handi lid, 6 katori bowls, golden spice embers, hover/pause controls, and graceful WebGL / reduced-motion static fallback.
- **Kg / Litre Quantity Calculator + Per-Person Guide**: All 88 dishes estimate cleanly in **kg / litres** (no massive piece counts like `~3470 pieces`) with per-person examples (e.g., `80 g / person (0.08 kg)`), course-sharing dilution factors, buffers, and `Quantity to Be Confirmed by Caterer` fallback for unpredictable live counters.
- **Complete Indian Food Catalogue & Dish-Matched Photos**: Searchable, filterable catalogue with Vegetarian, Non-Veg, Jain-option, course, and regional cuisine filters using dish-matched photography crops.
- **6 Predefined Catering Packages**: Classic Vegetarian, Premium Vegetarian, Royal Non-Vegetarian, Grand Wedding Feast, Corporate Catering, and South Indian Traditional — with interactive dish swap, remove, and add-on customization.
- **8-Step Smart Menu Builder**: Event Type → Guests → Food Preference → Service Style → Package/À La Carte → Customization & Optional Services → Review → WhatsApp Enquiry.
- **Persistent Catering Cart & WhatsApp Ordering**: Zustand + `localStorage` cart drawer, full cart page, React Hook Form + Zod event enquiry form, live English WhatsApp preview, copy-message fallback, and explicit reminder that customers must press **Send** inside WhatsApp.
- **Zero Invented Pricing or Claims**: Default dish/package prices are `null` so the UI displays **Request Quote** rather than inventing commercial rates or substituting `₹0`. Brand info, history, and dietary disclaimers are clearly marked editable placeholders.

## Local Development

```bash
npm install
npm run dev
```

## Validation & Build

```bash
npm run lint     # TypeScript check
npm test         # Vitest unit tests
npm run build    # Production static build -> ./dist
npm run preview  # Preview ./dist locally
```

## Customizing Business Data

Edit files independently from UI components:

- `src/config/business.ts` — Brand name, WhatsApp number (international format without `+`), email, address, disclaimers.
- `src/config/guestSettings.ts` — Minimum/maximum guests, step, event types, service styles & buffer percentages.
- `src/config/pricingSettings.ts` — INR locale, quote fallback label, course-sharing retention rules.
- `src/data/dishes.ts` — All dishes, descriptions, dietary flags, portion rules, and INR prices (`null` = `Request Quote`).
- `src/data/packages.ts` — All 6 predefined packages and customization rules.
- `src/data/services.ts` — Catering service descriptions, optional add-on services, and gallery items.

## GitHub Pages Deployment

1. Push this repository to the `main` branch on GitHub.
2. Open **Repository Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` runs `npm run lint`, `npm test`, `npm run build`, and deploys `./dist` automatically.
4. Routing uses `HashRouter` and Vite uses `base: './'`, so navigation, page refresh, and relative assets work seamlessly on `https://<username>.github.io/<repo>/`.
