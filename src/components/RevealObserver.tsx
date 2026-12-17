"use client";
import { useEffect } from "react";

/**
 * Minimal reveal-on-scroll for any element with the `reveal` class.
 * Content is visible without JS; respects prefers-reduced-motion via CSS.
 */
export function RevealObserver() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    const scan = () => {
      document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
        // Already on screen at load: show immediately, no animation flash.
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
        else io.observe(el);
      });
    };
    scan();
    root.setAttribute("data-reveal", "");
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
