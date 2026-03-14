import { type ButtonHTMLAttributes, forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const buttonVariants = tv({
  base: "inline-flex items-center justify-center gap-2 font-mono text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed enabled:cursor-pointer",
  variants: {
    variant: {
      default:
        "bg-accent-green text-[#0A0A0A] enabled:hover:bg-accent-green/80",
      secondary: "bg-[#2E2E2E] text-[#F2F3F0] enabled:hover:bg-[#3D3D3D]",
      destructive: "bg-destructive text-white enabled:hover:bg-destructive/80",
      outline:
        "border border-border bg-transparent text-[#F2F3F0] enabled:hover:bg-border enabled:hover:text-[#F2F3F0]",
      ghost:
        "text-[#9CA3AF] enabled:hover:bg-border enabled:hover:text-[#F2F3F0]",
      link: "text-[#F2F3F0] underline-offset-4 enabled:hover:underline",
    },
    size: {
      default: "py-2.5 px-6",
      sm: "py-2 px-4 text-xs",
      lg: "py-3 px-8 text-sm",
      icon: "p-2.5",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={buttonVariants({ variant, size, className })}
        ref={ref}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
