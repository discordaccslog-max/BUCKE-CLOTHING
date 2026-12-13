/**
 * TikTok Pixel events.
 *
 * window.ttq is created by the inline base snippet in <TikTokPixel />, which
 * is server-rendered at the top of <body>, so the queue exists before any
 * click handler can run. It is still absent for anyone blocking the pixel, so
 * every call guards.
 *
 * Prices on this site are in cents; TikTok expects major currency units.
 */
import type { CartLine } from "@/types/cart";

const CURRENCY = "USD";

/**
 * Fires AddToCart for the line just added to the bag.
 *
 * content_id is the product id, which on this catalogue is the slug — the same
 * value a product feed built from these pages would use, so the events match
 * if a TikTok catalogue is added later. The bag keys lines by colour and size,
 * but a feed has no entry per variant, so the event stays at product level.
 */
export function trackAddToCart(line: Omit<CartLine, "quantity">, quantity: number): void {
  if (typeof window === "undefined" || !window.ttq) return;

  const price = line.price / 100;
  window.ttq.track("AddToCart", {
    contents: [
      {
        content_id: line.productId,
        content_type: "product",
        content_name: line.name,
        quantity,
        price,
      },
    ],
    value: Number((price * quantity).toFixed(2)),
    currency: CURRENCY,
  });
}
