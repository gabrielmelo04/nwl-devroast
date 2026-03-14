import { forwardRef, type HTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const badgeVariants = tv({
  base: "inline-flex items-center gap-2 font-mono transition-colors",
  variants: {
    variant: {
      critical: "text-accent-red",
      warning: "text-accent-amber",
      good: "text-accent-green",
      verdict: "text-accent-red",
    },
    size: {
      default: "text-[12px]",
      sm: "text-[12px]",
      lg: "text-[13px]",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

const badgeDotVariants = tv({
  base: "rounded-full",
  variants: {
    variant: {
      critical: "bg-accent-red",
      warning: "bg-accent-amber",
      good: "bg-accent-green",
      verdict: "bg-accent-red",
    },
    size: {
      default: "h-2 w-2",
      sm: "h-2 w-2",
      lg: "h-2 w-2",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export interface BadgeProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={badgeVariants({ variant, size, className })}
        {...props}
      >
        <span className={badgeDotVariants({ variant, size })} />
        {children}
      </div>
    );
  },
);

Badge.displayName = "Badge";

export { Badge, badgeDotVariants, badgeVariants };
