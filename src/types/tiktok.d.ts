/**
 * The TikTok Pixel's global, as far as this site uses it. The base snippet
 * defines window.ttq; it is absent until that script has run, and absent for
 * anyone blocking it, so every call site must guard.
 */
interface TikTokPixelQueue {
  page: () => void;
  track: (event: string, params?: Record<string, unknown>) => void;
  identify: (params: Record<string, unknown>) => void;
  grantConsent: () => void;
  revokeConsent: () => void;
}

interface Window {
  ttq?: TikTokPixelQueue;
}
