/** The big rounded black button used for Add to cart and Secure checkout. */
export const bigButtonClasses =
  "flex h-16 w-full items-center justify-center gap-3 rounded-full bg-linear-to-b from-grey-600 via-grey-900 to-black font-display text-xl font-extrabold tracking-wide text-white uppercase shadow-[0_8px_18px_-6px_rgb(0_0_0/0.55)] transition hover:brightness-125 active:translate-y-px";

/**
 * The checkout's own button, in Stripe's purple rather than the store's black,
 * so the payment step reads as handed over to the processor. Same geometry as
 * bigButtonClasses, so it sits in the same rhythm as Add to cart.
 */
export const stripeButtonClasses =
  "flex h-16 w-full items-center justify-center gap-3 rounded-full bg-linear-to-b from-stripe-light via-stripe to-stripe-dark font-display text-xl font-extrabold tracking-wide text-white uppercase shadow-[0_8px_18px_-6px_rgb(99_91_255/0.6)] transition hover:brightness-110 active:translate-y-px";
