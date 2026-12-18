import { useEffect } from "react";

/**
 * Cross-page links such as /ai-agents/ to /#work change the URL, then React
 * renders the section. With scroll-behavior: smooth, browsers often give up
 * and leave scrollY at 0. A reload still works, because the section exists
 * before the browser's later fragment pass. This waits for the section and
 * scrolls to it, then checks again in case that first scroll is cancelled.
 */

function hashTarget(): HTMLElement | null {
  const hash = window.location.hash;
  if (hash.length < 2) return null;
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    /* keep the raw id */
  }
  return document.getElementById(id);
}

function isAligned(el: HTMLElement) {
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  return Math.abs(el.getBoundingClientRect().top - margin) < 80;
}

if (typeof window !== "undefined" && window.location.hash.length > 1 && "scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

export function useHashScroll() {
  useEffect(() => {
    if (window.location.hash.length < 2) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticks = 0;
    let smoothAt = 0;
    let trusted = 0;

    const release = () => {
      if ("scrollRestoration" in history) history.scrollRestoration = "auto";
    };

    const timer = window.setInterval(() => {
      ticks += 1;
      const el = hashTarget();
      if (!el) {
        if (ticks > 40) {
          window.clearInterval(timer);
          release();
        }
        return;
      }
      if (isAligned(el)) {
        trusted += 1;
        if (trusted >= 8) {
          window.clearInterval(timer);
          release();
        }
        return;
      }
      trusted = 0;
      if (smoothAt === 0) {
        smoothAt = ticks;
        el.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
        return;
      }
      if (ticks - smoothAt >= 8 && window.scrollY < 48) {
        el.scrollIntoView({ block: "start", behavior: "auto" });
      }
      if (ticks > 40) {
        window.clearInterval(timer);
        release();
      }
    }, 100);

    const onHide = () => release();
    const onShow = () => {
      const el = hashTarget();
      if (el && !isAligned(el)) el.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
    };
    window.addEventListener("pagehide", onHide);
    window.addEventListener("pageshow", onShow);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pagehide", onHide);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);
}
