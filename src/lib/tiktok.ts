/**
 * TikTok Pixel events.
 *
 * window.ttq is created by the inline base snippet in <TikTokPixel />, which
 * is server-rendered at the top of <body>, so the queue exists before any
 * click handler can run. It is still absent for anyone blocking the pixel, so
 * every call guards.
 *
 * Prices on this site are in cents; TikTok expects major currency units.
 *
 * The four events below are the funnel TikTok asks a commerce advertiser for:
 * ViewContent, AddToCart, InitiateCheckout and Purchase. The event names are
 * TikTok's own standard codes and must match exactly, or the event arrives as
 * a custom one that cannot be used to optimize a campaign. Note that the
 * purchase event is "Purchase"; "CompletePayment" is the name some platform
 * integrations use and is not a standard pixel code.
 */
import type { CartLine } from "@/types/cart";

const CURRENCY = "USD";

const toMajor = (cents: number): number => Number((cents / 100).toFixed(2));

type TrackedLine = Pick<CartLine, "productId" | "name" | "price"> & { quantity: number };

/**
 * One entry of TikTok's `contents` array.
 *
 * content_id is the product id, which on this catalogue is the slug — the same
 * value a product feed built from these pages would use, so the events match
 * if a TikTok catalogue is added later. The bag keys lines by colour and size,
 * but a feed has no entry per variant, so events stay at product level.
 */
function content(line: TrackedLine) {
  return {
    content_id: line.productId,
    content_type: "product",
    content_name: line.name,
    quantity: line.quantity,
    price: toMajor(line.price),
  };
}

function track(event: string, params: Record<string, unknown>): void {
  if (typeof window === "undefined" || !window.ttq) return;
  window.ttq.track(event, params);
}

/** A product page was opened. */
export function trackViewContent(product: { id: string; name: string; price: number }): void {
  track("ViewContent", {
    contents: [content({ productId: product.id, name: product.name, price: product.price, quantity: 1 })],
    value: toMajor(product.price),
    currency: CURRENCY,
  });
}

/** A line was added to the bag. */
export function trackAddToCart(line: Omit<CartLine, "quantity">, quantity: number): void {
  track("AddToCart", {
    contents: [content({ ...line, quantity })],
    value: toMajor(line.price * quantity),
    currency: CURRENCY,
  });
}

/** The checkout page was reached with a bag that has something in it. */
export function trackInitiateCheckout(lines: CartLine[], totalCents: number): void {
  if (lines.length === 0) return;
  track("InitiateCheckout", {
    contents: lines.map(content),
    value: toMajor(totalCents),
    currency: CURRENCY,
  });
}

/** Payment came back successful. */
export function trackPurchase(order: { orderNumber?: string; lines: CartLine[]; totalCents: number }): void {
  track("Purchase", {
    contents: order.lines.map(content),
    value: toMajor(order.totalCents),
    currency: CURRENCY,
    ...(order.orderNumber ? { order_id: order.orderNumber } : {}),
  });
}
