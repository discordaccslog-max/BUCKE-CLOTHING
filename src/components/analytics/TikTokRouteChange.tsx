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
  const reported = useRef<string | null>(null);

  useEffect(() => {
    // The first path is already covered by the snippet's own ttq.page(), so it
    // is recorded without firing. Comparing paths rather than counting runs
    // keeps a re-run on the same path from sending a second view, which React
    // Strict Mode causes in development.
    if (reported.current === null) {
      reported.current = pathname;
      return;
    }
    if (reported.current === pathname) return;
    reported.current = pathname;
    window.ttq?.page();
  }, [pathname]);

  return null;
}
