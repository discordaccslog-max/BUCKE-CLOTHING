import type { ProductImage } from "../types/product";

export interface LookbookEntry {
  id: string;
  image: ProductImage;
  caption: string;
  /** Slugs of products worn in the look. */
  productSlugs: string[];
  /** Grid shape on the lookbook page. */
  layout: "tall" | "wide" | "square";
}

export const lookbookSeason = {
  title: "Winter 26",
  subtitle: "Shot on the edge of the treeline, first light.",
};

function img(id: string, w: number, h: number, alt: string): ProductImage {
  return { src: `/editorial/look-${id}.svg`, alt, width: w, height: h };
}

// Images are placeholders until editorial photography exists.
export const lookbook: LookbookEntry[] = [
  { id: "01", layout: "tall", image: img("01", 1600, 2400, "Model in a studded zip hoodie and barbed wire denim"), caption: "Pink Star Stud Zip Hoodie, Barbed Wire Denim", productSlugs: ["pink-star-stud-zip-hoodie", "barbed-wire-denim-coal-1"] },
  { id: "02", layout: "square", image: img("02", 1600, 1600, "Close crop of a rhinestone halo tee"), caption: "Halo Rhinestone Tee", productSlugs: ["halo-rhinestone-tee-washed-grey"] },
  { id: "03", layout: "wide", image: img("03", 2400, 1600, "Figure in a zip hoodie and repaired denim"), caption: "Raffle Zip Up, Slub Repaired Denim", productSlugs: ["raffle-zip-up", "slub-repaired-denim-dirty-wash"] },
  { id: "04", layout: "tall", image: img("04", 1600, 2400, "Appliqué zip hoodie against dark timber"), caption: "Star Appliqué Zip Hoodie", productSlugs: ["star-applique-zip-hoodie-cream"] },
  { id: "05", layout: "square", image: img("05", 1600, 1600, "Detail of cheetah-print torn denim"), caption: "Cheetah Torn Denim", productSlugs: ["cheetah-torn-denim-coal"] },
  { id: "06", layout: "tall", image: img("06", 1600, 2400, "Model in a cross-print long sleeve and blue denim"), caption: "Cross Long Sleeve Tee, Basic Denim", productSlugs: ["cross-long-sleeve-tee", "basic-denim-blue"] },
  { id: "07", layout: "wide", image: img("07", 2400, 1600, "Printed hoodie on a stone ledge"), caption: "Cherub Washed Hoodie", productSlugs: ["cherub-washed-hoodie"] },
  { id: "08", layout: "square", image: img("08", 1600, 1600, "Bankroll Club long sleeve, flat lay"), caption: "Bankroll Club Long Sleeve", productSlugs: ["bankroll-club-long-sleeve"] },
];
