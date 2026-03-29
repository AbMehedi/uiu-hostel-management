import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]",
        secondary: "bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]",
        destructive: "bg-[hsl(var(--destructive)/0.2)] text-[hsl(var(--destructive))] border border-[hsl(var(--destructive)/0.3)]",
        outline: "border border-[hsl(var(--border))] text-[hsl(var(--foreground))]",
        success: "bg-[hsl(142_70%_45%/0.2)] text-[hsl(142_70%_55%)] border border-[hsl(142_70%_45%/0.3)]",
        warning: "bg-[hsl(38_92%_50%/0.2)] text-[hsl(38_92%_60%)] border border-[hsl(38_92%_50%/0.3)]",
        pending: "bg-[hsl(38_92%_50%/0.2)] text-[hsl(38_92%_60%)] border border-[hsl(38_92%_50%/0.3)]",
        "in-progress": "bg-[hsl(213_85%_45%/0.2)] text-[hsl(213_85%_65%)] border border-[hsl(213_85%_45%/0.3)]",
        resolved: "bg-[hsl(142_70%_45%/0.2)] text-[hsl(142_70%_55%)] border border-[hsl(142_70%_45%/0.3)]",
        closed: "bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] border border-[hsl(var(--border))]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
