/* ─── Category hero images ─────────────────────────────────────────────── */
import breadsImg    from "@assets/generated_images/bakery/breads.jpg";
import pastriesImg  from "@assets/generated_images/bakery/pastries.jpg";
import cakesImg     from "@assets/generated_images/bakery/cakes.jpg";
import cookiesImg   from "@assets/generated_images/bakery/cookies.jpg";
import savoryImg    from "@assets/generated_images/bakery/savory.jpg";
import seasonalImg  from "@assets/generated_images/bakery/seasonal.jpg";

/* ─── Per-item images ──────────────────────────────────────────────────── */
import sourdoughImg     from "@assets/generated_images/bakery/items/sourdough.jpg";
import baguetteImg      from "@assets/generated_images/bakery/items/baguette.jpg";
import briocheImg       from "@assets/generated_images/bakery/items/brioche.jpg";
import croissantImg     from "@assets/generated_images/bakery/items/croissant.jpg";
import painAuChocImg    from "@assets/generated_images/bakery/items/pain-au-chocolat.jpg";
import danishImg        from "@assets/generated_images/bakery/items/danish.jpg";
import muffinImg        from "@assets/generated_images/bakery/items/muffin.jpg";
import cinnamonRollImg  from "@assets/generated_images/bakery/items/cinnamon-roll.jpg";
import eclairImg        from "@assets/generated_images/bakery/items/eclair.jpg";
import macaronImg       from "@assets/generated_images/bakery/items/macaron.jpg";
import chocolateCakeImg from "@assets/generated_images/bakery/items/chocolate-cake.jpg";
import cheesecakeImg    from "@assets/generated_images/bakery/items/cheesecake.jpg";
import borekImg         from "@assets/generated_images/bakery/items/borek.jpg";
import focacciaImg      from "@assets/generated_images/bakery/items/focaccia.jpg";
import kunafaImg        from "@assets/generated_images/bakery/items/kunafa.jpg";

/* ─── Category map ─────────────────────────────────────────────────────── */
export const categoryImages: Record<string, string> = {
  Breads:   breadsImg,
  Pastries: pastriesImg,
  Cakes:    cakesImg,
  Cookies:  cookiesImg,
  Savory:   savoryImg,
  Seasonal: seasonalImg,
};

export function getCategoryImage(categoryName: string | null | undefined): string | undefined {
  if (!categoryName) return undefined;
  return categoryImages[categoryName];
}

/* ─── Per-item keyword rules ───────────────────────────────────────────── */
/** Each entry: [image, ...keywords that must appear in the item name (case-insensitive)] */
const itemKeywords: [string, ...string[]][] = [
  [kunafaImg,        "kunafa", "knafeh", "konafa"],
  [borekImg,         "borek", "börek", "burek", "boreka"],
  [focacciaImg,      "focaccia", "foccacia"],
  [eclairImg,        "eclair", "éclair"],
  [macaronImg,       "macaron", "macaroon"],
  [painAuChocImg,    "pain au chocolat", "chocolate croissant", "pain chocolat"],
  [croissantImg,     "croissant"],
  [cinnamonRollImg,  "cinnamon roll", "cinnamon bun", "kanelbullar"],
  [danishImg,        "danish", "danish pastry"],
  [briocheImg,       "brioche"],
  [baguetteImg,      "baguette"],
  [sourdoughImg,     "sourdough", "sourdough loaf", "pain au levain"],
  [chocolateCakeImg, "chocolate cake", "chocolate gateau", "gâteau chocolat"],
  [cheesecakeImg,    "cheesecake", "cheese cake"],
  [muffinImg,        "muffin", "blueberry muffin"],
];

/**
 * Returns the best-matching per-item image, or falls back to the category image.
 * Matching is done by checking if any keyword appears in the item name (case-insensitive).
 */
export function getItemImage(
  itemName: string | null | undefined,
  categoryName: string | null | undefined,
): string | undefined {
  if (itemName) {
    const lower = itemName.toLowerCase();
    for (const [img, ...keywords] of itemKeywords) {
      if (keywords.some(kw => lower.includes(kw))) return img;
    }
  }
  return getCategoryImage(categoryName);
}
