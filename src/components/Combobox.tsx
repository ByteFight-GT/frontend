"use client";

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Input, InputProps } from "./Input";


export interface ComboboxOption {
  value: string;
  label: string;
}
export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  id?: string;
  allowCustomValue?: boolean;
  portalContainer?: HTMLElement | null;
  inputProps: InputProps;
}
export function Combobox({
  options,
  value = "",
  onValueChange,
  label,
  id,
  allowCustomValue = false,
  portalContainer,
  inputProps = {},
}: ComboboxProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const listId = `${inputId}-options`;
  const [open, setOpen] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const optionRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const filteredOptions = options.filter((option) => {
    const query = value.trim().toLowerCase();
    if (!query) return true;
    return (
      option.label.toLowerCase().includes(query) ||
      option.value.toLowerCase().includes(query)
    );
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onValueChange?.(event.target.value);
    setOpen(true);
  };

  const handleSelect = (nextValue: string) => {
    onValueChange?.(nextValue);
    setOpen(false);
    inputRef.current?.focus();
  };

  // sus way to make the options focusable lol
  // this is probably super dumb
  const focusFirstOption = () => {
    optionRefs.current[0]?.focus();
  };
  const handleInputKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (
      (event.key === "Tab" || event.key === "ArrowDown") &&
      open &&
      filteredOptions.length > 0
    ) {
      event.preventDefault();
      focusFirstOption();
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <PopoverPrimitive.Root
        open={open}
        onOpenChange={setOpen}
        modal={false}
      >
        <PopoverPrimitive.Anchor asChild>
          <Input
            label={label}
            ref={inputRef}
            id={inputId}
            role="combobox"
            aria-autocomplete="list"
            aria-controls={listId}
            aria-expanded={open}
            value={value}
            onChange={handleChange}
            onKeyDown={handleInputKeyDown}
            onFocus={() => setOpen(true)}
            onClick={() => setOpen(true)}
            {...inputProps}
          />
        </PopoverPrimitive.Anchor>

        <PopoverPrimitive.Portal container={portalContainer ?? undefined}>
          <PopoverPrimitive.Content
            id={listId}
            align="start"
            sideOffset={4}
            onOpenAutoFocus={(event) => event.preventDefault()}
            onPointerDownOutside={(event) => {
              if (
                event.target instanceof Node &&
                inputRef.current?.contains(event.target)
              ) {
                event.preventDefault();
              }
            }}
            onInteractOutside={(event) => {
              if (
                event.target instanceof Node &&
                inputRef.current?.contains(event.target)
              ) {
                event.preventDefault();
              }
            }}
            className="z-50 w-[var(--radix-popover-trigger-width)] border border-border bg-background text-foreground card-shadow duration-100 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0"
          >
            <div className="max-h-60 overflow-y-auto p-1">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option, index) => (
                  <button
                    key={option.value}
                    type="button"
                    ref={(element) => {
                      optionRefs.current[index] = element;
                    }}
                    onClick={() => handleSelect(option.value)}
                    className="block w-full px-2 py-1 text-left text-sm outline-none hover:bg-accent"
                  >
                    {option.label}
                  </button>
                ))
              ) : allowCustomValue && value.trim() ? (
                <p className="px-2 py-1 italic text-sm text-muted-foreground">
                  Custom value: {value}
                </p>
              ) : (
                <p className="px-2 py-1 text-sm text-muted-foreground">
                  No options found.
                </p>
              )}
            </div>
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    </div>
  );
}
