"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Fires ttq.page() on client-side navigation.
 *
 * The base snippet calls it once on load. Because the storefront navigates on
 * the client, that alone would record only whichever page a visitor landed on
 * and miss every product and category view after it.
 *
 * Query-only changes (?sort=, price filters) are deliberately not tracked:
 * reading them needs useSearchParams, which would force a Suspense boundary
 * and opt pages out of static rendering for an analytics call.
 */
export function TikTokRouteChange() {
  const pathname = usePathname();
  const seenFirst = useRef(false);

  useEffect(() => {
    // Skip the first run: the snippet's own ttq.page() already covered it.
    if (!seenFirst.current) {
      seenFirst.current = true;
      return;
    }
    window.ttq?.page();
  }, [pathname]);

  return null;
}
