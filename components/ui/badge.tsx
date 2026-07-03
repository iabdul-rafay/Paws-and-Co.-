import { type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full font-heading font-medium",
  {
    variants: {
      variant: {
        primary: "bg-primary/15 text-primary",
        secondary: "bg-secondary/15 text-secondary-foreground",
        accent: "bg-accent/25 text-accent-foreground",
        muted: "bg-muted text-muted-foreground",
        success: "bg-success/20 text-success",
        outline: "border border-border text-ink bg-surface",
      },
      size: {
        sm: "text-xs px-2.5 py-1",
        md: "text-sm px-3.5 py-1.5",
      },
    },
    defaultVariants: { variant: "muted", size: "md" },
  }
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}
