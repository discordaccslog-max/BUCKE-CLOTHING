"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";

/**
 * Pixel ID. Not a secret: it ships inside client-side code by design and is
 * visible to anyone who opens the page source.
 */
const PIXEL_ID = "DCF4RIJC77U4MQDEKIRG";

/** TikTok's base snippet, verbatim, minus its own <script> wrapper. */
const BASE_SNIPPET = `
!function (w, d, t) {
  w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(
var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script")
;n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};

  ttq.load('${PIXEL_ID}');
  ttq.page();
}(window, document, 'ttq');
`;

/**
 * TikTok Pixel.
 *
 * TikTok's instructions say to drop the snippet between <head> tags on every
 * page. In the App Router the equivalent is next/script with
 * strategy="afterInteractive": Next injects it once per session and keeps it
 * out of the way of first paint, rather than it being re-run per route.
 *
 * The snippet calls ttq.page() a single time, on load. Because the storefront
 * navigates on the client, that would record only whichever page a visitor
 * landed on — every later product or category view would go uncounted. The
 * effect below fires ttq.page() on each subsequent path change to cover that.
 *
 * Query changes alone (?sort=, price filters) are deliberately not tracked:
 * reading them needs useSearchParams, which would force a Suspense boundary
 * and opt pages out of static rendering for an analytics call.
 */
export function TikTokPixel() {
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

  return (
    <Script id="tiktok-pixel" strategy="afterInteractive">
      {BASE_SNIPPET}
    </Script>
  );
}
