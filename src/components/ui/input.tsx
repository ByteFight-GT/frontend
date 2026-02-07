import React from "react"
import { cn } from "@/lib/utils"
import { Label } from "./label";

export interface InputProps extends React.ComponentPropsWithoutRef<"input"> {
  label?: string
}

export const Input = React.forwardRef<
  HTMLInputElement, InputProps
>(
  ({ className, type, name, label, ...props }: InputProps, ref) => {

    const theInput = (
      <input
        type={type}
        name={name}
        className={cn(
          "flex w-full rounded-md border border-input bg-background px-3 py-1.5 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        )}
        ref={ref}
        {...props}
      />
    );

    if (label) {
      return (
        <div>
          <Label htmlFor={name}>
            <p className='text-sm text-secondary-foreground mb-1'>{label}</p>
          </Label>
          {theInput}
        </div>
      )
    } else {
      return theInput;
    }
  }
)
Input.displayName = "Input"