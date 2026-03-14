"use client";

import { Toggle as TogglePrimitive } from "@radix-ui/react-toggle";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

export function Toggle({
  className,
  pressed: controlledPressed,
  onPressedChange,
  ...props
}: React.ComponentProps<typeof TogglePrimitive>) {
  const [pressed, setPressed] = useState(false);
  const isPressed =
    controlledPressed !== undefined ? controlledPressed : pressed;

  return (
    <TogglePrimitive
      pressed={isPressed}
      onPressedChange={(pressed) => {
        setPressed(pressed);
        onPressedChange?.(pressed);
      }}
      className={className}
      {...props}
    >
      <div
        className={twMerge(
          "rounded-full transition-colors",
          isPressed
            ? "h-[22px] w-[40px] p-[3px] bg-accent-green"
            : "h-[22px] w-[40px] p-[3px] bg-border",
        )}
      >
        <div
          className={twMerge(
            "block rounded-full bg-text-primary transition-transform",
            "h-4 w-4",
            isPressed ? "translate-x-[18px]" : "translate-x-[3px]",
          )}
        />
      </div>
    </TogglePrimitive>
  );
}
