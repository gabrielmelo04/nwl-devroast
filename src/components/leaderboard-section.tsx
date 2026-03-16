import { Suspense } from "react";
import { getLeaderboardData } from "@/components/leaderboard-data";
import {
  LeaderboardWithData,
  LeaderboardWithDataSkeleton,
} from "@/components/leaderboard-with-data";

export async function LeaderboardSection() {
  const { submissions, metrics } = await getLeaderboardData(3);

  return (
    <Suspense fallback={<LeaderboardWithDataSkeleton limit={3} />}>
      <LeaderboardWithData
        submissions={submissions}
        metrics={metrics}
        limit={3}
      />
    </Suspense>
  );
}
