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
 * Catalogue images are served straight to the browser instead of through the
 * Next/Vercel image optimizer. The storefront is past Vercel's free-tier image
 * optimization quota, so any image the optimizer has not already cached comes
 * back as 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED and renders as a broken
 * image. That covers both the CDN-hosted imports (Ditch, Stocka, Fyredwrld)
 * and the local shots under /public/products, which are already sized to
 * 1200x1200 WebP by scripts/enhance.cjs, plus review photos under
 * /public/reviews.
 *
 * Revert to optimizing (drop the `unoptimized` props) once the quota resets or
 * the plan is upgraded.
 */
export function servesUnoptimized(src: string): boolean {
  return (
    src.startsWith("https://cdn.shopify.com/") ||
    src.startsWith("https://2kwrld.com/") ||
    src.startsWith("/brand/") ||
    src.startsWith("/products/") ||
    src.startsWith("/reviews/")
  );
}
