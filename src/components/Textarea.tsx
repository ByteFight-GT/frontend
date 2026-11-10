"use client";

import React from "react";

import { cn } from "@/utils/shadcn";
import { InputLabel } from "./InputLabel";

export interface TextareaProps extends React.ComponentProps<"textarea"> {
  label?: string;
}

const COMMON_TEXTAREA_CLASSES =
  "w-full border border-border bg-secondary text-sm px-3 py-1.5 transition-all duration-100 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50";

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = "", label, required, name, ...rest }, ref) => {
    const uniqueName = React.useId();
    const id = name || uniqueName;

    const textareaElement = (
      <textarea
        className={cn(COMMON_TEXTAREA_CLASSES, className)}
        id={id}
        name={id}
        required={required}
        ref={ref}
        {...rest}
      />
    );

    if (label) {
      return (
        <div className="flex flex-col gap-2">
          <InputLabel required={required} htmlFor={id}>
            <p className="mb-1 text-sm text-secondary-foreground">{label}</p>
          </InputLabel>
          {textareaElement}
        </div>
      );
    }

    return textareaElement;
  },
);

Textarea.displayName = "Textarea";
