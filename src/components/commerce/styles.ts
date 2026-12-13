/** The big rounded black button used for Add to cart and Secure checkout. */
export const bigButtonClasses =
  "flex h-16 w-full items-center justify-center gap-3 rounded-full bg-linear-to-b from-grey-600 via-grey-900 to-black font-display text-xl font-extrabold tracking-wide text-white uppercase shadow-[0_8px_18px_-6px_rgb(0_0_0/0.55)] transition hover:brightness-125 active:translate-y-px";

/**
 * The checkout's own button: flat ink, no gradient and no coloured glow, so
 * the last step of the page is the quietest thing on it. Same height and
 * radius as bigButtonClasses, so it keeps the rhythm of Add to cart.
 */
export const checkoutButtonClasses =
  "flex h-16 w-full items-center justify-center gap-3 rounded-full bg-ink font-display text-xl font-extrabold tracking-wide text-white uppercase transition-colors duration-150 hover:bg-grey-800 active:translate-y-px disabled:bg-grey-600";
