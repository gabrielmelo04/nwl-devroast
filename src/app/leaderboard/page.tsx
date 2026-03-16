"use client";

import { Leaderboard } from "@/components/leaderboard";
import { trpc } from "@/trpc/provider";

function LeaderboardPageContent() {
  const { data: metrics, isLoading: metricsLoading } =
    trpc.metrics.getGlobalMetrics.useQuery(undefined, {
      staleTime: 1000 * 60 * 60,
    });

  if (metricsLoading || !metrics) {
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
            <div className="flex items-center gap-3">
              <div className="h-4 w-24 bg-[#2A2A2A] animate-pulse rounded" />
              <span className="font-mono text-[12px] text-[#6B7280]">·</span>
              <div className="h-4 w-20 bg-[#2A2A2A] animate-pulse rounded" />
            </div>
          </div>
        </div>
      </main>
    );
  }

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
          <div className="flex items-center gap-3">
            <span className="font-mono text-[12px] text-[#6B7280]">
              {metrics.totalSubmissions.toLocaleString()} submissions
            </span>
            <span className="font-mono text-[12px] text-[#6B7280]">·</span>
            <span className="font-mono text-[12px] text-[#6B7280]">
              avg score: {metrics.averageScore.toFixed(1)}/10
            </span>
          </div>
        </div>

        <Leaderboard limit={20} />
      </div>
    </main>
  );
}

export default function LeaderboardPage() {
  return <LeaderboardPageContent />;
}
