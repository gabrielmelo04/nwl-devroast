function LeaderboardSkeleton() {
  return (
    <div className="w-full border border-[#2A2A2A] bg-[#171717]">
      <div className="flex items-center h-12 px-5 border-b border-[#2A2A2A]">
        <span className="w-[50px] font-mono text-[13px] font-medium text-[#6B7280]">
          rank
        </span>
        <span className="w-[70px] font-mono text-[13px] font-medium text-[#6B7280]">
          score
        </span>
        <span className="flex-1 font-mono text-[13px] font-medium text-[#6B7280]">
          code
        </span>
        <span className="w-[100px] font-mono text-[13px] font-medium text-[#6B7280]">
          lang
        </span>
      </div>
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center h-[52px] px-5 border-b border-[#2A2A2A] last:border-b-0"
        >
          <span className="w-[50px] font-mono text-[13px]">
            <div className="h-4 w-6 bg-[#2A2A2A] animate-pulse rounded" />
          </span>
          <span className="w-[70px] font-mono text-[13px] font-bold text-[#EF4444]">
            <div className="h-4 w-8 bg-[#2A2A2A] animate-pulse rounded" />
          </span>
          <span className="flex-1 font-mono text-[13px] text-[#F2F3F0]">
            <div className="h-4 w-64 bg-[#2A2A2A] animate-pulse rounded" />
          </span>
          <span className="w-[100px] font-mono text-[13px] text-[#9CA3AF]">
            <div className="h-4 w-12 bg-[#2A2A2A] animate-pulse rounded" />
          </span>
        </div>
      ))}
    </div>
  );
}

function LeaderboardMetricsSkeleton() {
  return (
    <div className="flex items-center gap-3">
      <div className="h-4 w-24 bg-[#2A2A2A] animate-pulse rounded" />
      <span className="font-mono text-[12px] text-[#6B7280]">·</span>
      <div className="h-4 w-20 bg-[#2A2A2A] animate-pulse rounded" />
    </div>
  );
}

export default function Loading() {
  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <div className="max-w-[960px] mx-auto px-10 pt-12">
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[32px] font-bold text-[#10B981]">
              &gt;
            </span>
            <h1 className="font-mono text-[28px] font-bold text-[#F2F3F0]">
              shame_leaderboard
            </h1>
          </div>
          <p className="font-mono text-[14px] text-[#9CA3AF]">
            // the most roasted code on the internet
          </p>
          <LeaderboardMetricsSkeleton />
        </div>

        <LeaderboardSkeleton />
      </div>
    </main>
  );
}
