const usdWhole = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
const usdCents = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** Formats an amount in cents. Whole dollar amounts drop the ".00"; others show both digits ($61.20). */
export function formatPrice(cents: number): string {
  return cents % 100 === 0 ? usdWhole.format(cents / 100) : usdCents.format(cents / 100);
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Shopify CDN URLs are served direct to the browser rather than through the
 * Next/Vercel image optimizer: the storefront carries 250+ CDN-hosted products
 * (Ditch + Stocka imports), and routing those through the optimizer blows
 * through Vercel's free-tier quota and the image comes back as a 402. Images
 * in /public/products/ are still optimized normally.
 */
export function isShopifyCdn(src: string): boolean {
  return src.startsWith("https://cdn.shopify.com/");
}

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

/** Small counts read as words in running copy ("seven sizes"); larger ones stay as digits. */
export function numberWord(n: number): string {
  return NUMBER_WORDS[n] ?? String(n);
}
