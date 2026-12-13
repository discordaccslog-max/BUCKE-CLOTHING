"use client";

import { useEffect } from "react";
import { trackPurchase } from "@/lib/tiktok";
import type { CartLine } from "@/types/cart";

/**
 * Fires the TikTok Purchase event when a customer lands on /order-success
 * after a successful payment.
 *
 * Reads the same localStorage entry that src/lib/checkout stashes before
 * redirecting to the payment provider, because the provider sends the
 * customer back to a bare URL with no order in it and the bag has been left
 * behind by then. ConfirmationEmailTrigger clears that entry, but only once
 * its POST resolves, so this synchronous read runs first; the component is
 * mounted ahead of it to keep that order.
 *
 * Guards mirror the email trigger: its own sessionStorage flag so a refresh
 * cannot bill a second purchase, entries over an hour old are ignored as an
 * abandoned checkout, and landing here with nothing stashed fires nothing.
 */
export function PurchaseTracker() {
  useEffect(() => {
    const STASH_KEY = "bucke_pending_order";
    const SENT_FLAG = "bucke_purchase_tracked";
    const MAX_AGE_MS = 60 * 60 * 1000;

    try {
      if (sessionStorage.getItem(SENT_FLAG)) return;

      const raw = localStorage.getItem(STASH_KEY);
      if (!raw) return;

      const data = JSON.parse(raw) as {
        order?: { orderNumber?: string; lines?: CartLine[]; totalCents?: number };
        createdAt?: number;
      };
      const order = data.order;
      if (!order?.lines?.length || typeof order.totalCents !== "number") return;
      if (typeof data.createdAt === "number" && Date.now() - data.createdAt > MAX_AGE_MS) return;

      trackPurchase({ orderNumber: order.orderNumber, lines: order.lines, totalCents: order.totalCents });
      sessionStorage.setItem(SENT_FLAG, "1");
    } catch {
      // Storage blocked or the entry is not readable: no purchase recorded.
    }
  }, []);

  return null;
}
