---
name: Kanz Bakery Whop checkout
description: Whop payment integration details for Kanz Bakery ecommerce checkout
---

## Setup
- Whop connector: `conn_whop_01KXKB7DJSZ7X8QBZ65G5X9JMJ`
- Company ID: `biz_UU4IitrYPe6OBm` (stored as `WHOP_COMPANY_ID` env var)
- Product: "Kanz Bakery Order" → `prod_QmDdAjwyOUaGK`
- Helper scripts at project root: `whop-mcp.mjs`, `whop-api.mjs`
- SDK client: `artifacts/api-server/src/lib/whopClient.ts`

## Critical rule
**Why:** `billing_period: 0` causes a Whop API error ("billing period cannot be zero if plan is renewal"). Must use `plan_type: "one_time"` for one-time payments — do NOT set `billing_period` at all.

**How to apply:** Any POST to `/api/v1/plans` for a cart checkout must include `plan_type: "one_time"` and omit `billing_period`.

## Flow
1. Frontend POST `/api/whop/checkout` with `{ totalAmount, customerName?, orderRef? }`
2. API creates a Whop plan (one_time, exact cart total) + checkout config → returns `{ purchase_url }`
3. Frontend redirects to `purchase_url` (Whop hosted checkout)
4. On return, Whop redirects to `/checkout/success` → cart is cleared

## Pages
- `/checkout` — `artifacts/kanz-bakery/src/pages/checkout.tsx`
- `/checkout/success` — `artifacts/kanz-bakery/src/pages/checkout-success.tsx`
- API route — `artifacts/api-server/src/routes/whop.ts`

## Note
zod is not available in the api-server esbuild bundle — use manual validation in Express routes.
