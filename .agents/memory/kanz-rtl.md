---
name: Kanz Bakery RTL Implementation
description: How RTL is wired and what needs manual handling when lang==='ar'
---

## How RTL works
`LanguageProvider` sets `document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'` in a useEffect. Browser automatically flips flex-row, inline text direction, and logical CSS properties.

## What needs manual attention in JSX
1. **Framer-motion x animations** — `x: -40` means "from left" regardless of dir. Flip based on lang: `x: lang === 'ar' ? 40 : -40`
2. **Hero gradient direction** — `bg-gradient-to-r` doesn't auto-flip. Use: `lang === 'ar' ? 'bg-gradient-to-l' : 'bg-gradient-to-r'`
3. **ArrowRight icons** — add `rotate-180` class when `lang === 'ar'`
4. **`space-x-*` Tailwind utilities** — these add margin-left and don't flip. Use `gap-*` instead.

## What works automatically
- `ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-` Tailwind logical utilities
- Flex row reversal (browser handles with `dir="rtl"` on html)
- Text alignment in flex/grid children

**Why:** Discovered through audit — most Tailwind directional issues were from space-x-* and bg-gradient-to-r. All others use logical props already.
