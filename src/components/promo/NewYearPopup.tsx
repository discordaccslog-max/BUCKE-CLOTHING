"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Sheet } from "@/components/ui/Sheet";
import { promo } from "@/data/storefront";

/**
 * One showing per visitor per offer. Dismissing it, or opening the offer, sets
 * this. The figure and the end date are in the key, so changing either counts
 * as a new offer and reaches people who closed the last one; without that, an
 * edit here would only ever be seen by first-time visitors.
 */
const SEEN_KEY = `bucke:promo:new-year:${promo.percentOff}:${promo.endsAt}`;

/** Never interrupt someone who is paying, or who has just paid. */
const QUIET_PATHS = ["/checkout", "/order-success", "/order-failed", "/payment"];

const MONTH_DAY = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric" });

export function NewYearPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    if (!promo.enabled) return;
    if (QUIET_PATHS.some((p) => pathname.startsWith(p))) return;

    // The date is read here rather than on the server: pages are cached, and a
    // cached render would keep offering this after it has ended.
    const ends = new Date(promo.endsAt).getTime();
    const remaining = ends - Date.now();
    if (remaining <= 0) return;

    try {
      if (localStorage.getItem(SEEN_KEY)) return;
    } catch {
      return; // storage blocked: treat as seen rather than showing it every page
    }

    const timer = setTimeout(() => {
      setDaysLeft(Math.max(1, Math.ceil((ends - Date.now()) / 86_400_000)));
      setOpen(true);
    }, promo.delayMs);
    return () => clearTimeout(timer);
  }, [pathname]);

  function close() {
    setOpen(false);
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* nothing to remember it with; it closes for this page either way */
    }
  }

  const ends = MONTH_DAY.format(new Date(promo.endsAt));

  return (
    <Sheet
      open={open}
      onClose={close}
      title={promo.title}
      side="center"
      bare
      className="w-full max-w-sm"
      closeClassName="text-ink/40 hover:bg-ink/10 hover:text-ink"
    >
      {/* Bone on the dark scrim, so the panel keeps a clear edge whether the
          page behind it is the near-black hero or a white product page. */}
      <div className="bg-bone px-8 py-10 text-ink sm:px-10 sm:py-11">
        <p className="type-label text-grey-600">{promo.eyebrow}</p>

        {/* The number is the design: condensed display type, sized to the
            panel rather than the viewport, with the one Ember accent on the
            word being sold. */}
        <p className="type-display mt-5 text-[clamp(2.75rem,11vw,3.75rem)] leading-[0.84]">
          <span className="type-label block text-xs text-grey-600">Up to</span>
          <span className="mt-2 block">{promo.percentOff}% OFF</span>
          <span className="block text-accent">JEANS</span>
        </p>

        <p className="mt-7 border-t border-ink/12 pt-5 text-sm leading-relaxed text-grey-600">
          Every pair is marked down. Ends {ends}
          {daysLeft !== null && <> &middot; {daysLeft} {daysLeft === 1 ? "day" : "days"} left</>}.
        </p>

        <Link
          href={promo.href}
          onClick={close}
          className="type-display mt-6 flex h-14 w-full items-center justify-center rounded-full bg-ink text-lg tracking-wide text-white uppercase transition-colors duration-150 hover:bg-grey-800"
        >
          Shop all jeans
        </Link>
      </div>
    </Sheet>
  );
}
