"use client";

import { ComponentProps } from "react";
import { useFormStatus } from "react-dom";
import { twMerge } from "tailwind-merge";

import { Button } from "./Button/Button";


type SubmitButtonProps = ComponentProps<typeof Button>

export function SubmitButton({children, className, ...rest}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button
    loading={pending}
    type="submit"
    aria-disabled={pending}
    className={twMerge("w-full", className)}
    {...rest}>
      {children}
    </Button>
  );
}