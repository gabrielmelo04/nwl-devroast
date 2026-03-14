import { forwardRef, type HTMLAttributes } from "react";
import { tv } from "tailwind-variants";

const leaderboardRowVariants = tv({
  base: "flex items-center gap-6 px-5 py-4 w-full border-b border-[#404040]",
});

const LeaderboardRowRoot = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div ref={ref} className={leaderboardRowVariants({ className })} {...props}>
      {children}
    </div>
  );
});

LeaderboardRowRoot.displayName = "LeaderboardRowRoot";

const leaderboardRankVariants = tv({
  base: "w-[50px] font-mono text-[12px] text-[#6b7280]",
});

const LeaderboardRowRank = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={leaderboardRankVariants({ className })}
      {...props}
    >
      {children}
    </div>
  );
});

LeaderboardRowRank.displayName = "LeaderboardRowRank";

const leaderboardScoreVariants = tv({
  base: "w-[70px] font-mono text-[12px] font-bold text-[#EF4444]",
});

const LeaderboardRowScore = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={leaderboardScoreVariants({ className })}
      {...props}
    >
      {children}
    </div>
  );
});

LeaderboardRowScore.displayName = "LeaderboardRowScore";

const leaderboardCodeVariants = tv({
  base: "flex-1 font-mono text-[12px] text-[#F2F3F0] truncate",
});

const LeaderboardRowCode = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={leaderboardCodeVariants({ className })}
      {...props}
    >
      {children}
    </div>
  );
});

LeaderboardRowCode.displayName = "LeaderboardRowCode";

const leaderboardLangVariants = tv({
  base: "w-[100px] font-mono text-[12px] text-[#9CA3AF]",
});

const LeaderboardRowLang = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={leaderboardLangVariants({ className })}
      {...props}
    >
      {children}
    </div>
  );
});

LeaderboardRowLang.displayName = "LeaderboardRowLang";

export {
  LeaderboardRowCode,
  LeaderboardRowLang,
  LeaderboardRowRank,
  LeaderboardRowRoot,
  LeaderboardRowScore,
};
