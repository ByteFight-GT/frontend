"use client";

import { useEffect } from "react";

const RICKROLL_URL = "https://www.youtube.com/watch?v=xvFZjo5PgG0";
const RICKROLL_PROBABILITY = 0.12;

function isSpecialHref(href: string): boolean {
  return (
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("javascript:")
  );
}

export default function RickrollLinkRoulette() {
  useEffect(() => {
    const originalOpen = window.open;

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || isSpecialHref(href)) return;
      if (Math.random() >= RICKROLL_PROBABILITY) return;

      event.preventDefault();

      if (anchor.target === "_blank") {
        originalOpen.call(window, RICKROLL_URL, "_blank", "noopener,noreferrer");
        return;
      }

      window.location.assign(RICKROLL_URL);
    };

    window.open = ((url?: string | URL, target?: string, features?: string) => {
      const normalizedUrl = typeof url === "string" ? url : url?.toString();
      if (
        normalizedUrl &&
        !isSpecialHref(normalizedUrl) &&
        Math.random() < RICKROLL_PROBABILITY
      ) {
        return originalOpen.call(window, RICKROLL_URL, target, features);
      }
      return originalOpen.call(window, url, target, features);
    }) as Window["open"];

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.open = originalOpen;
    };
  }, []);

  return null;
}
