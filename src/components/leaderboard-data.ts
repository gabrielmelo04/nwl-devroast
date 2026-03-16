import { appRouter } from "@/server/api/router";
import { createTRPCContext } from "@/server/context";

export interface LeaderboardSubmission {
  id: string;
  score: number;
  code: string;
  language: string;
}

export interface LeaderboardMetrics {
  totalSubmissions: number;
  averageScore: number;
}

export interface LeaderboardData {
  submissions: LeaderboardSubmission[];
  metrics: LeaderboardMetrics;
}

export async function getLeaderboardData(
  limit: number = 3,
): Promise<LeaderboardData> {
  "use cache";

  const ctx = await createTRPCContext();
  const caller = appRouter.createCaller(ctx);

  const [submissions, metrics] = await Promise.all([
    caller.leaderboard.getWorstSubmissions({ limit }),
    caller.metrics.getGlobalMetrics(),
  ]);

  return { submissions, metrics };
}
