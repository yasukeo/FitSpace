import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-display uppercase tracking-wide font-semibold transition-[transform,background-color,color,border-color] duration-200 outline-none focus-visible:outline-2 focus-visible:outline-orange focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px [&_svg]:size-[1.1em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-orange text-ink hover:bg-orange-400 shadow-[0_8px_30px_-12px_rgba(255,144,0,0.7)]",
        outline:
          "border border-bone/25 text-bone hover:border-orange hover:text-orange bg-transparent",
        ghost: "text-bone hover:text-orange bg-transparent",
        whatsapp:
          "bg-[#1f3a2e] text-[#dffbe8] border border-[#25D366]/40 hover:border-[#25D366] hover:bg-[#234534]",
      },
      size: {
        sm: "h-10 px-4 text-xs rounded-md",
        md: "h-12 px-6 text-sm rounded-md",
        lg: "h-14 px-8 text-base rounded-lg",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
