---
name: Kanz Bakery Per-Item Images
description: Where item images live and how keyword matching works
---

## Image locations
- Category images: `attached_assets/generated_images/bakery/{breads,pastries,cakes,cookies,savory,seasonal}.jpg`
- Per-item images: `attached_assets/generated_images/bakery/items/{sourdough,baguette,brioche,croissant,pain-au-chocolat,danish,muffin,cinnamon-roll,eclair,macaron,chocolate-cake,cheesecake,borek,focaccia,kunafa}.jpg`
- Menu hero: `attached_assets/generated_images/bakery/menu_hero.jpg`

## Lookup logic (`src/lib/category-images.ts`)
`getItemImage(itemName, categoryName)` — keyword-matches item name against a priority-ordered table; falls back to `getCategoryImage(categoryName)`. Order matters: more specific terms (pain-au-chocolat) checked before generic (croissant).

**Why:** API items don't always have imageUrl; keyword matching avoids all cookies/pastries showing the same photo.
