import { forwardRef, type HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export interface ScoreRingProps extends HTMLAttributes<HTMLDivElement> {
  score: number;
  maxScore?: number;
}

const ScoreRing = forwardRef<HTMLDivElement, ScoreRingProps>(
  ({ className, score, maxScore = 10, ...props }, ref) => {
    const percentage = (score / maxScore) * 100;
    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    const gradientId = `score-gradient-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div
        ref={ref}
        className={twMerge("relative w-[180px] h-[180px]", className)}
        {...props}
      >
        <svg
          className="absolute inset-0 w-full h-full -rotate-90"
          viewBox="0 0 100 100"
        >
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-accent-green)" />
              <stop offset="35%" stopColor="var(--color-accent-amber)" />
              <stop offset="36%" stopColor="var(--color-accent-amber)" />
              <stop offset="100%" stopColor="var(--color-accent-amber)" />
            </linearGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="#0a0a0a"
            stroke="var(--color-border)"
            strokeWidth="4"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <span className="font-mono text-5xl font-bold text-text-primary leading-none">
              {score.toFixed(1)}
            </span>
            <span className="font-mono text-base text-text-tertiary">
              /{maxScore}
            </span>
          </div>
        </div>
      </div>
    );
  },
);

ScoreRing.displayName = "ScoreRing";

export { ScoreRing };
