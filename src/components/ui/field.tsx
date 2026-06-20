import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "@/lib/utils";

export const Label = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(
      "font-display text-xs font-medium uppercase tracking-[0.18em] text-muted",
      className,
    )}
    {...props}
  />
));
Label.displayName = "Label";

const fieldBase =
  "w-full rounded-md border border-line bg-ink-800/70 px-4 text-bone placeholder:text-muted/60 outline-none transition-colors focus-visible:border-orange focus-visible:outline-2 focus-visible:outline-orange focus-visible:outline-offset-1 aria-[invalid=true]:border-red-400/70";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn(fieldBase, "h-12", className)} {...props} />
));
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(fieldBase, "min-h-28 resize-y py-3", className)}
    {...props}
  />
));
Textarea.displayName = "Textarea";
