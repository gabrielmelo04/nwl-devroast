import { Suspense } from "react";
import { getLeaderboardData } from "@/components/leaderboard-data";
import {
  LeaderboardWithData,
  LeaderboardWithDataSkeleton,
} from "@/components/leaderboard-with-data";

export default async function LeaderboardPage() {
  const { submissions, metrics } = await getLeaderboardData(20);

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

        <Suspense fallback={<LeaderboardWithDataSkeleton limit={20} />}>
          <LeaderboardWithData
            submissions={submissions}
            metrics={metrics}
            limit={20}
          />
        </Suspense>
      </div>
    </main>
  );
}
