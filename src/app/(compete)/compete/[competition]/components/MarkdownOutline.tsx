"use client";

import React, { useEffect, useRef, useState } from "react";

import type { OutlineHeading } from "@/utils/markdownOutline";
import { cn } from "@/utils/shadcn";
import { useCompetition } from "./CompetitionProvider";

/** how far (px) below the top of the scroll area a heading can be and still count as the current section */
const ACTIVE_OFFSET_PX = 40;

type MarkdownOutlineProps = {
  headings: OutlineHeading[];
  className?: string;
};

/**
 * Sticky, full-height list of a markdown document's headings.
 * Clicking an entry scrolls to that heading; the section currently
 * being read is highlighted. Expects headings to be rendered with
 * the ids from `extractMarkdownOutline`.
 */
export function MarkdownOutline({ headings, className }: MarkdownOutlineProps) {
  const { mainRef } = useCompetition();
  const navRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | null>(headings[0]?.id ?? null);

  const minDepth = Math.min(...headings.map((h) => h.depth));

  // track which section is at the top of the scroll area
  useEffect(() => {
    const main = mainRef.current;
    if (!main || headings.length === 0) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const mainTop = main.getBoundingClientRect().top;
      let current = headings[0].id;

      if (main.scrollTop + main.clientHeight >= main.scrollHeight - 2) {
        // at the very bottom, the last section can never reach the top
        current = headings[headings.length - 1].id;
      } else {
        for (const heading of headings) {
          const el = document.getElementById(heading.id);
          if (!el) continue;
          if (el.getBoundingClientRect().top - mainTop > ACTIVE_OFFSET_PX) break;
          current = heading.id;
        }
      }

      setActiveId(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    main.addEventListener("scroll", schedule, { passive: true });
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(main);

    return () => {
      main.removeEventListener("scroll", schedule);
      resizeObserver.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [headings, mainRef]);

  // match the height of the scroll area so the outline spans all of it
  useEffect(() => {
    const main = mainRef.current;
    const nav = navRef.current;
    if (!main || !nav) {
      return;
    }

    const sync = () => nav.style.setProperty("--outline-h", `${main.clientHeight}px`);
    sync();
    const resizeObserver = new ResizeObserver(sync);
    resizeObserver.observe(main);
    return () => resizeObserver.disconnect();
  }, [mainRef]);

  // keep the active entry visible when the outline itself is scrollable
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || !activeId) {
      return;
    }

    const link = nav.querySelector<HTMLElement>(`a[data-heading-id="${CSS.escape(activeId)}"]`);
    if (!link) {
      return;
    }

    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const margin = 64;
    if (linkRect.top < navRect.top + margin) {
      nav.scrollTop -= navRect.top + margin - linkRect.top;
    } else if (linkRect.bottom > navRect.bottom - margin) {
      nav.scrollTop += linkRect.bottom - (navRect.bottom - margin);
    }
  }, [activeId]);

  if (headings.length === 0) {
    return null;
  }

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav
      ref={navRef}
      aria-label="Page outline"
      className={cn(
        // negative margin + padding cancel the page's 4rem vertical padding,
        // so the outline covers the full height of the scroll area
        "sticky top-0 -my-16 py-16 self-start shrink-0 w-48 overflow-y-auto",
        "h-[var(--outline-h,100vh)] font-family-normal text-sm",
        "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      <ul className="border-l border-border">
        {headings.map((heading) => {
          const active = heading.id === activeId;
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                data-heading-id={heading.id}
                aria-current={active ? "location" : undefined}
                onClick={(event) => handleClick(event, heading.id)}
                style={{ paddingLeft: `${0.75 + (heading.depth - minDepth) * 0.75}rem` }}
                className={cn(
                  "-ml-px block border-l py-1 pr-2 leading-snug transition-colors duration-100",
                  active
                    ? "border-foreground text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                  heading.depth === minDepth && "font-medium",
                )}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
