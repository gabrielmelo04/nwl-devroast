import { forwardRef, type HTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const diffLineVariants = tv({
  base: "flex items-center gap-2 font-mono text-[13px] px-4 py-2 w-full",
  variants: {
    type: {
      removed: "bg-[#EF4444]/10 text-[#9CA3AF]",
      added: "bg-[#10B981]/10 text-[#F2F3F0]",
      context: "bg-transparent text-[#9CA3AF]",
    },
  },
});

export interface DiffLineProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof diffLineVariants> {}

const DiffLineRoot = forwardRef<HTMLDivElement, DiffLineProps>(
  ({ className, type, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={diffLineVariants({ type, className })}
        {...props}
      >
        {children}
      </div>
    );
  },
);

DiffLineRoot.displayName = "DiffLineRoot";

const diffLinePrefixVariants = tv({
  base: "font-mono text-[13px] w-3",
  variants: {
    type: {
      removed: "text-[#EF4444]",
      added: "text-[#10B981]",
      context: "text-[#6b7280]",
    },
  },
});

export interface DiffLinePrefixProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof diffLinePrefixVariants> {}

const DiffLinePrefix = forwardRef<HTMLSpanElement, DiffLinePrefixProps>(
  ({ className, type, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={diffLinePrefixVariants({ type, className })}
        {...props}
      >
        {children}
      </span>
    );
  },
);

DiffLinePrefix.displayName = "DiffLinePrefix";

const DiffLineCode = forwardRef<
  HTMLSpanElement,
  HTMLAttributes<HTMLSpanElement>
>(({ className, children, ...props }, ref) => {
  return (
    <span ref={ref} className={`flex-1 ${className}`} {...props}>
      {children}
    </span>
  );
});

DiffLineCode.displayName = "DiffLineCode";

export { DiffLineCode, DiffLinePrefix, DiffLineRoot, diffLineVariants };
