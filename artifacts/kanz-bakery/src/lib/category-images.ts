/* ─── Category hero images ─────────────────────────────────────────────── */
import breadsImg    from "@assets/generated_images/bakery/breads.jpg";
import pastriesImg  from "@assets/generated_images/bakery/pastries.jpg";
import cakesImg     from "@assets/generated_images/bakery/cakes.jpg";
import cookiesImg   from "@assets/generated_images/bakery/cookies.jpg";
import savoryImg    from "@assets/generated_images/bakery/savory.jpg";
import seasonalImg  from "@assets/generated_images/bakery/seasonal.jpg";

/* ─── Per-item images — breads ─────────────────────────────────────────── */
import sourdoughImg      from "@assets/generated_images/bakery/items/sourdough.jpg";
import baguetteImg       from "@assets/generated_images/bakery/items/baguette.jpg";
import briocheImg        from "@assets/generated_images/bakery/items/brioche.jpg";
import focacciaImg       from "@assets/generated_images/bakery/items/focaccia.jpg";
import ciabattaImg       from "@assets/generated_images/bakery/items/ciabatta.jpg";
import multigrainImg     from "@assets/generated_images/bakery/items/multigrain-batard.webp";
import wholeWheatImg     from "@assets/generated_images/bakery/items/whole-wheat-loaf.jpg";
import seededRyeImg      from "@assets/generated_images/bakery/items/seeded-rye.jpg";

/* ─── Per-item images — pastries ───────────────────────────────────────── */
import croissantImg      from "@assets/generated_images/bakery/items/croissant.jpg";
import almondCroissantImg from "@assets/generated_images/bakery/items/almond-croissant.jpg";
import painAuChocImg     from "@assets/generated_images/bakery/items/pain-au-chocolat.jpg";
import danishImg         from "@assets/generated_images/bakery/items/danish.jpg";
import cinnamonRollImg   from "@assets/generated_images/bakery/items/cinnamon-roll.jpg";
import muffinImg         from "@assets/generated_images/bakery/items/muffin.jpg";
import cardamomBunImg    from "@assets/generated_images/bakery/items/cardamom-bun.jpg";
import milleFeuilleImg   from "@assets/generated_images/bakery/items/mille-feuille.jpg";
import parisBrestImg     from "@assets/generated_images/bakery/items/paris-brest.jpg";
import pistachioEclairImg from "@assets/generated_images/bakery/items/pistachio-eclair.jpg";
import eclairImg         from "@assets/generated_images/bakery/items/eclair.jpg";
import strawberryTartImg from "@assets/generated_images/bakery/items/strawberry-tart.jpg";

/* ─── Per-item images — cakes ──────────────────────────────────────────── */
import chocolateCakeImg  from "@assets/generated_images/bakery/items/chocolate-cake.jpg";
import cheesecakeImg     from "@assets/generated_images/bakery/items/cheesecake.jpg";
import basqueCheesecakeImg from "@assets/generated_images/bakery/items/basque-cheesecake.jpg";
import caramelAppleTartImg from "@assets/generated_images/bakery/items/caramel-apple-tart.jpg";
import chocolateTorteImg from "@assets/generated_images/bakery/items/chocolate-torte.jpg";
import honeyRoseCakeImg  from "@assets/generated_images/bakery/items/honey-rose-cake.jpg";
import lemonPolentaImg   from "@assets/generated_images/bakery/items/lemon-polenta-cake.jpg";
import operaCakeImg      from "@assets/generated_images/bakery/items/opera-cake.jpg";
import stickyDateImg     from "@assets/generated_images/bakery/items/sticky-date-pudding.png";

/* ─── Per-item images — cookies ────────────────────────────────────────── */
import macaronImg           from "@assets/generated_images/bakery/items/macaron.jpg";
import almondBiscottiImg    from "@assets/generated_images/bakery/items/almond-biscotti.jpg";
import chocChipCookieImg    from "@assets/generated_images/bakery/items/choc-chip-cookie.jpg";
import florentineImg        from "@assets/generated_images/bakery/items/florentine.jpg";
import pistachioShortbreadImg from "@assets/generated_images/bakery/items/pistachio-shortbread.jpg";
import tahiniCookieImg      from "@assets/generated_images/bakery/items/tahini-cookie.jpg";

/* ─── Per-item images — savory ─────────────────────────────────────────── */
import borekImg          from "@assets/generated_images/bakery/items/borek.jpg";
import galetteImg        from "@assets/generated_images/bakery/items/galette.jpg";
import fatayerImg        from "@assets/generated_images/bakery/items/fatayer.jpg";
import mushroomTartImg   from "@assets/generated_images/bakery/items/mushroom-tart.jpg";
import salmonTartineImg  from "@assets/generated_images/bakery/items/salmon-tartine.jpg";
import spinachQuicheImg  from "@assets/generated_images/bakery/items/spinach-quiche.jpg";

/* ─── Per-item images — seasonal / Middle Eastern ──────────────────────── */
import kunafaImg         from "@assets/generated_images/bakery/items/kunafa.jpg";
import luqaimatImg       from "@assets/generated_images/bakery/items/luqaimat.jpg";
import maamoulImg        from "@assets/generated_images/bakery/items/maamoul.webp";
import bassousaImg       from "@assets/generated_images/bakery/items/basbousa.jpg";
import roseChouxImg      from "@assets/generated_images/bakery/items/rose-choux.jpg";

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
/**
 * Each entry: [image, ...keywords matched against the item name (case-insensitive)]
 * Order matters — more specific rules come first.
 */
const itemKeywords: [string, ...string[]][] = [
  /* ── Seasonal / Middle Eastern ──────────────────────────────────────── */
  [kunafaImg,              "kunafa", "knafeh", "konafa", "pistachio & saffron kunafa"],
  [luqaimatImg,            "luqaimat", "lokma", "loukoumades", "date honey fritter"],
  [maamoulImg,             "maamoul", "ma'amoul", "maamoul date"],
  [bassousaImg,            "basbousa", "basbousa", "semolina cake", "orange blossom basbousa"],
  [roseChouxImg,           "rose & cardamom choux", "rose cardamom choux", "choux bun", "cream puff"],

  /* ── Savory ─────────────────────────────────────────────────────────── */
  [borekImg,               "borek", "börek", "burek", "boreka", "za'atar cheese borek"],
  [galetteImg,             "galette", "caramelized onion", "brie galette"],
  [fatayerImg,             "fatayer", "lamb & pine nut", "meat pie"],
  [mushroomTartImg,        "mushroom gruyère", "mushroom tart", "mushroom gruyere"],
  [salmonTartineImg,       "salmon tartine", "smoked salmon"],
  [spinachQuicheImg,       "spinach & feta", "spinach feta", "quiche"],
  [focacciaImg,            "focaccia", "olive & rosemary"],

  /* ── Cakes ───────────────────────────────────────────────────────────── */
  [basqueCheesecakeImg,    "basque burnt cheesecake", "basque cheesecake"],
  [caramelAppleTartImg,    "caramel apple tart"],
  [chocolateTorteImg,      "dark chocolate torte", "chocolate torte"],
  [honeyRoseCakeImg,       "honey rose layer cake", "honey rose cake"],
  [lemonPolentaImg,        "lemon polenta cake", "lemon polenta"],
  [operaCakeImg,           "pistachio & raspberry opera", "opera cake", "opera"],
  [stickyDateImg,          "sticky date pudding", "sticky date"],
  [chocolateCakeImg,       "chocolate cake", "chocolate gateau", "gâteau chocolat", "dark chocolate"],
  [cheesecakeImg,          "cheesecake", "cheese cake"],

  /* ── Cookies ─────────────────────────────────────────────────────────── */
  [macaronImg,             "macaron", "macaroon", "french macaron"],
  [almondBiscottiImg,      "almond biscotti", "biscotti"],
  [chocChipCookieImg,      "brown butter chocolate chip", "chocolate chip"],
  [florentineImg,          "chocolate orange florentine", "florentine"],
  [pistachioShortbreadImg, "pistachio shortbread"],
  [tahiniCookieImg,        "tahini sesame", "sesame cookie", "tahini cookie"],

  /* ── Pastries ────────────────────────────────────────────────────────── */
  [milleFeuilleImg,        "mille-feuille", "mille feuille", "napoleon"],
  [parisBrestImg,          "paris-brest", "paris brest"],
  [pistachioEclairImg,     "pistachio éclair", "pistachio eclair"],
  [eclairImg,              "eclair", "éclair"],
  [strawberryTartImg,      "strawberry tart"],
  [cardamomBunImg,         "cardamom morning bun", "morning bun"],
  [almondCroissantImg,     "almond croissant"],
  [painAuChocImg,          "pain au chocolat", "chocolate croissant", "pain chocolat"],
  [croissantImg,           "croissant", "butter croissant"],
  [cinnamonRollImg,        "cinnamon roll", "cinnamon bun", "kanelbullar"],
  [danishImg,              "danish", "cheese danish"],
  [muffinImg,              "muffin", "blueberry muffin"],

  /* ── Breads ──────────────────────────────────────────────────────────── */
  [sourdoughImg,           "sourdough", "pain au levain", "sourdough country loaf"],
  [baguetteImg,            "baguette"],
  [briocheImg,             "brioche"],
  [ciabattaImg,            "ciabatta"],
  [multigrainImg,          "multigrain", "batard", "multigrain batard"],
  [wholeWheatImg,          "whole wheat", "whole wheat honey"],
  [seededRyeImg,           "seeded rye", "rye bread"],
];

/**
 * Returns the best-matching per-item image, falling back to the category image.
 */
export function getItemImage(
  itemName: string | null | undefined,
  categoryName: string | null | undefined,
): string | undefined {
  if (itemName) {
    const lower = itemName.toLowerCase();
    for (const [img, ...keywords] of itemKeywords) {
      if (keywords.some(kw => lower.includes(kw.toLowerCase()))) return img;
    }
  }
  return getCategoryImage(categoryName);
}
