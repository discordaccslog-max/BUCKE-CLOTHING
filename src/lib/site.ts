function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const site = {
  name: "Bucke",
  legalName: "Bucke Clothing",
  tagline: "Built heavy. Cut quiet.",
  description:
    "Bucke is streetwear: graphic hoodies, longsleeves, shirts and wide-leg denim.",
  url: resolveSiteUrl(),
  email: "studio@buckeclothing.com",
  instagram: "https://instagram.com/buckeclothing",
} as const;

export interface NavItem {
  href: string;
  label: string;
  /** Whole category sold out: shown everywhere, linked nowhere. */
  soldOut?: boolean;
}

export const mainNav: readonly NavItem[] = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop/hoodies", label: "Hoodies" },
  // Whole category is sold out: shown but not linked. Keep in step with
  // SOLD_OUT_CATEGORIES in scripts/import-config.ts.
  { href: "/shop/longsleeves", label: "Longsleeves", soldOut: true },
  { href: "/shop/shirts", label: "Shirts" },
  { href: "/shop/pants-jeans", label: "Pants & Jeans" },
];

export const secondaryNav = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
