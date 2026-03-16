import { leaderboardRouter } from "./routers/leaderboard";
import { metricsRouter } from "./routers/metrics";
import { roastRouter } from "./routers/roast";
import { router } from "./trpc";

export const appRouter = router({
  leaderboard: leaderboardRouter,
  metrics: metricsRouter,
  roast: roastRouter,
});

export type AppRouter = typeof appRouter;
