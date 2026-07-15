---
name: Kanz Bakery Stack
description: Architecture, key file locations, and conventions for the Kanz Bakery monorepo
---

## Stack
- **Frontend:** React + Vite at `artifacts/kanz-bakery/` (previewPath `/`)
- **Backend:** Express 5 at `artifacts/api-server/` (previewPath `/api`)
- **DB:** PostgreSQL + Drizzle ORM at `lib/db/`
- **API contract:** OpenAPI → codegen to `lib/api-client-react/` (React Query hooks)

## Key conventions
- i18n: `src/context/language.tsx` — LanguageProvider with EN/FR/AR translations + `t(key)` function
- Images: `attached_assets/generated_images/bakery/` (category) + `/items/` (per-item)
- Colors: dusty rose primary `337 52% 62%`, seafoam mint secondary `168 38% 62%`, pastel lavender accent `280 32% 72%`
- Fonts: DM Sans (sans), Fraunces (serif), Cairo/Amiri for Arabic
- Animations: framer-motion; fadeUp + staggerContainer variants used throughout
- Logical CSS properties used everywhere: `ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-` (RTL-safe)

**Why:** Logical props + html dir attribute handles most RTL layout automatically without component-level branching.
