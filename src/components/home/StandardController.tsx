"use client";

import { inView } from "framer-motion";
import { useLayoutEffect } from "react";

/**
 * Draws the tech-pack dimension lines in when the flat scrolls into view.
 * Server HTML is final (lines drawn); this only holds them back when the
 * flat starts below the fold and motion is allowed, the same rule Reveal
 * follows. See .spec-flat in globals.css.
 */
export function StandardController({ flatId }: { flatId: string }) {
  useLayoutEffect(() => {
    const flat = document.getElementById(flatId);
    if (!flat) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (flat.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    flat.dataset.measure = "pending";
    const stop = inView(
      flat,
      () => {
        flat.dataset.measure = "done";
      },
      { margin: "0px 0px -20% 0px" },
    );
    return () => {
      stop();
      delete flat.dataset.measure;
    };
  }, [flatId]);

  return null;
}
