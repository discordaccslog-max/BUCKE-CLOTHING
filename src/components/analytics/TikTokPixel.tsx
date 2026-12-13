import { TikTokRouteChange } from "./TikTokRouteChange";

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
 * Rendered on the server so the snippet is present in the HTML document
 * itself. That matters twice over: it runs during parsing, before the page
 * becomes interactive, and TikTok's own setup check fetches the page and
 * looks for the base code in the markup. An earlier version used next/script
 * with strategy="afterInteractive", which injects the tag from the client
 * after hydration — visitors were tracked, but Events Manager reported "we
 * can't detect pixel ... base code on your page", because by then it was
 * reading HTML that never contained it.
 *
 * The snippet calls ttq.page() a single time, on load. The storefront
 * navigates on the client, so TikTokRouteChange fires it again on each later
 * path change; without that, only a visitor's landing page would be counted.
 */
export function TikTokPixel() {
  return (
    <>
      <script id="tiktok-pixel" dangerouslySetInnerHTML={{ __html: BASE_SNIPPET }} />
      <TikTokRouteChange />
    </>
  );
}
