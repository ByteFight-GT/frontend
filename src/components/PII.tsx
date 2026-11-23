"use client";

import { cn } from "@/utils/shadcn";
import { useState, type MouseEvent, type ReactNode } from "react";
import type { HTMLAttributes } from "react";


const DEFAULT_CLASSES = "px-2 border border-destructive/50";

type PIIProps = HTMLAttributes<HTMLSpanElement> & {
  textWhenHidden?: string;
  children?: ReactNode;
};
export function PII({
  textWhenHidden = "***",
  children: _children,
  className,
  ...props
}: PIIProps) {
  const [revealed, setRevealed] = useState(false);

  function handleClick(event: MouseEvent<HTMLSpanElement>) {
    props.onClick?.(event);
    if (!event.defaultPrevented) {
      setRevealed((current) => !current);
    }
  }

  return (
    <span
      className={cn(DEFAULT_CLASSES, className)}
      {...props}
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(event) => {
        props.onKeyDown?.(event);
        if (!event.defaultPrevented && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          setRevealed((current) => !current);
        }
      }}
    >
      {revealed ? _children : textWhenHidden}
    </span>
  );
}
