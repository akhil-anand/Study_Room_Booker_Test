import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl px-4 h-11 text-sm font-semibold transition-all active:scale-95 disabled:opacity-45 disabled:pointer-events-none",
  { variants: { variant: {
    default: "bg-primary text-white hover:bg-teal-900",
    outline: "border border-neutral-200 bg-white hover:bg-neutral-50",
    ghost: "hover:bg-black/5",
    destructive: "bg-red-50 text-red-800 hover:bg-red-100"
  } }, defaultVariants: { variant: "default" } }
);

export function Button({ asChild, variant, className, ...props }:
  React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, className }))} {...props} />;
}
