import { avg, count, desc, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { leaderboard, submissions } from "@/db/schema";
import { publicProcedure, router } from "../trpc";

export const metricsRouter = router({
  getGlobalMetrics: publicProcedure.query(async () => {
    const result = await db
      .select({
        totalSubmissions: count(),
        averageScore: avg(submissions.score),
      })
      .from(submissions);

    const { totalSubmissions, averageScore } = result[0] || {
      totalSubmissions: 0,
      averageScore: null,
    };

    const avgScore = averageScore ? parseFloat(averageScore.toString()) : 0;

    return {
      totalSubmissions: totalSubmissions || 0,
      averageScore: Number(avgScore.toFixed(1)),
    };
  }),
});
