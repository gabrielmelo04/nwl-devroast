import { forwardRef, type HTMLAttributes } from "react";
import { tv } from "tailwind-variants";

const analysisCardVariants = tv({
  base: "w-[480px] rounded-none border border-[#404040] bg-transparent p-5 gap-3 flex flex-col",
});

const AnalysisCardRoot = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div ref={ref} className={analysisCardVariants({ className })} {...props}>
      {children}
    </div>
  );
});

AnalysisCardRoot.displayName = "AnalysisCardRoot";

const analysisCardLabelVariants = tv({
  base: "flex items-center gap-2",
});

const AnalysisCardLabel = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement> & { variant?: "critical" | "warning" | "good" }
>(({ className, variant = "warning", children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={analysisCardLabelVariants({ className })}
      {...props}
    >
      {children}
    </div>
  );
});

AnalysisCardLabel.displayName = "AnalysisCardLabel";

const analysisCardTitleVariants = tv({
  base: "font-mono text-[13px] text-[#F2F3F0]",
});

const AnalysisCardTitle = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={analysisCardTitleVariants({ className })}
      {...props}
    >
      {children}
    </p>
  );
});

AnalysisCardTitle.displayName = "AnalysisCardTitle";

const analysisCardDescriptionVariants = tv({
  base: "font-mono text-[12px] text-[#9CA3AF] leading-relaxed",
});

const AnalysisCardDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={analysisCardDescriptionVariants({ className })}
      {...props}
    >
      {children}
    </p>
  );
});

AnalysisCardDescription.displayName = "AnalysisCardDescription";

export {
  AnalysisCardDescription,
  AnalysisCardLabel,
  AnalysisCardRoot,
  AnalysisCardTitle,
};
