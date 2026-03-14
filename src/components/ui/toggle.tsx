import * as TogglePrimitive from "@radix-ui/react-toggle";
import { type ButtonHTMLAttributes, forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const toggleTrackVariants = tv({
  base: "rounded-full transition-colors",
  variants: {
    variant: {
      default: "",
      outline: "border border-border bg-transparent",
    },
    size: {
      default: "h-[22px] w-[40px] p-[3px]",
      sm: "h-[18px] w-[32px] p-[2px]",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

const toggleKnobVariants = tv({
  base: "block rounded-full bg-text-primary transition-transform",
  variants: {
    size: {
      default: "h-4 w-4",
      sm: "h-3 w-3",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export interface ToggleProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof toggleTrackVariants> {
  pressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  ({ className, variant, size, pressed, onPressedChange, ...props }, ref) => {
    return (
      <TogglePrimitive.Root
        ref={ref}
        pressed={pressed}
        onPressedChange={onPressedChange}
        className={className}
        {...props}
      >
        <div
          className={toggleTrackVariants({
            variant,
            size,
            className: pressed ? "bg-accent-green" : "bg-border",
          })}
        >
          <div
            className={toggleKnobVariants({
              size,
              className: pressed ? "translate-x-[18px]" : "translate-x-[3px]",
            })}
          />
        </div>
      </TogglePrimitive.Root>
    );
  },
);

Toggle.displayName = "Toggle";

export { Toggle, toggleKnobVariants, toggleTrackVariants };
