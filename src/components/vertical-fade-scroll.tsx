"use client";

import * as React from "react";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type VerticalFadeScrollProps = ComponentPropsWithoutRef<"div"> & {
  fadeSize?: number;
};

function getMaskImage(showTop: boolean, showBottom: boolean, fadeSize: number): string | undefined {
  if (!showTop && !showBottom) {
    return undefined;
  }

  if (showTop && showBottom) {
    return `linear-gradient(to bottom, transparent 0px, black ${fadeSize}px, black calc(100% - ${fadeSize}px), transparent 100%)`;
  }

  if (showTop) {
    return `linear-gradient(to bottom, transparent 0px, black ${fadeSize}px, black 100%)`;
  }

  return `linear-gradient(to bottom, black 0px, black calc(100% - ${fadeSize}px), transparent 100%)`;
}

export const DEFAULT_FADE_SIZE = 32;

/**
 * Vertical scroll container that fades out at the top/bottom edges
 * only when additional content is available in that direction.
 */
export default function VerticalFadeScroll({
  className,
  children,
  fadeSize = DEFAULT_FADE_SIZE,
  style,
  onScroll,
  ...props
}: VerticalFadeScrollProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [showTopFade, setShowTopFade] = React.useState(false);
  const [showBottomFade, setShowBottomFade] = React.useState(false);

  const updateFadeState = React.useCallback(() => {
    const el = containerRef.current;
    if (!el) {
      return;
    }

    const top = el.scrollTop > 1;
    const bottom = el.scrollTop + el.clientHeight < el.scrollHeight - 1;

    setShowTopFade(top);
    setShowBottomFade(bottom);
  }, []);

  React.useEffect(() => {
    updateFadeState();

    const el = containerRef.current;
    if (!el) {
      return;
    }

    const resizeObserver = new ResizeObserver(() => updateFadeState());
    resizeObserver.observe(el);

    const contentObserver = new MutationObserver(() => updateFadeState());
    contentObserver.observe(el, { childList: true, subtree: true, characterData: true });

    const onWindowResize = () => updateFadeState();
    window.addEventListener("resize", onWindowResize);

    return () => {
      resizeObserver.disconnect();
      contentObserver.disconnect();
      window.removeEventListener("resize", onWindowResize);
    };
  }, [children, updateFadeState]);

  const maskImage = getMaskImage(showTopFade, showBottomFade, fadeSize);

  return (
    <>
      <div
        ref={containerRef}
        className={cn("overflow-y-auto vertical-fade-scroll", className)}
        style={{
          ...style,
          maskImage,
          WebkitMaskImage: maskImage,
        }}
        onScroll={(event) => {
          updateFadeState();
          onScroll?.(event);
        }}
        {...props}
      >
        {children}
      </div>

      <style jsx>{`
        .vertical-fade-scroll {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .vertical-fade-scroll::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }
      `}</style>
    </>
  );
}
