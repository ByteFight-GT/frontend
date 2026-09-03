"use client";

import React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { LoadingSpinner } from "../LoadingSpinner"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../Tooltip"
import styles from "./Button.module.css"

const darkOnHoverAndActive = "[&:not(:disabled)]:hover:brightness-[80%] [&:not(:disabled)]:active:brightness-[70%]";
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition duration-100 "+
  "[&:not(:disabled)]:cursor-pointer "+
  "disabled:brightness-50 disabled:saturate-80",
  {
    variants: {
      variant: {
        default: styles["primary-button-bevel"] + " bg-primary text-primary-foreground " + darkOnHoverAndActive,
        complementary: styles["complementary-button-bevel"] + " bg-complementary text-foreground " + darkOnHoverAndActive,
        destructive: "bg-destructive text-destructive-foreground border border-secondary " + darkOnHoverAndActive,
        success: "bg-success text-success-foreground border border-secondary " + darkOnHoverAndActive,
        outline: "border border-border bg-background hover:border-muted-foreground text-foreground [&_svg.lucide]:text-muted-foreground",
        secondary: "border border-border bg-secondary hover:border-muted-foreground text-foreground [&_svg.lucide]:text-muted-foreground",
        ghost: "bg-transparent text-foreground " + darkOnHoverAndActive,
        link: "bg-transparent text-muted-foreground underline underline-offset-2 [&_svg.lucide]:text-muted-foreground " + darkOnHoverAndActive,
      },
      size: {
        default: "px-3 py-1.5",
        sm: "px-2",
        lg: "px-8 py-3 text-lg font-medium",
        icon: "h-8 w-8 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps extends 
	React.ButtonHTMLAttributes<HTMLButtonElement>,
	VariantProps<typeof buttonVariants> 
{
  asChild?: boolean;
  loading?: boolean;
  tooltip?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, tooltip, asChild = false, loading = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    const innerNode = loading? (
      <Comp
      ref={ref}
      disabled
      className={cn("relative", buttonVariants({ variant, size, className }))}
      {...props}>
        {children}
        <div className="absolute-cover backdrop-brightness-50 flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </Comp>
    ) : (
      <Comp
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}>
        {children}
      </Comp>
    );

    return tooltip? (
      <TooltipProvider>
        <Tooltip delayDuration={100}>
          <TooltipTrigger asChild>
            {innerNode}
          </TooltipTrigger>
          <TooltipContent>
            {tooltip}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    ) : innerNode;
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
