import { asc, desc, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { submissions } from "@/db/schema";
import { publicProcedure, router } from "../trpc";

export const leaderboardRouter = router({
  getWorstSubmissions: publicProcedure
    .input(z.object({ limit: z.number().min(1).max(100).default(20) }))
    .query(async ({ input }) => {
      const result = await db
        .select({
          id: submissions.id,
          score: submissions.score,
          code: submissions.code,
          language: submissions.language,
          createdAt: submissions.createdAt,
        })
        .from(submissions)
        .orderBy(desc(submissions.score))
        .limit(input.limit);

      return result.map((row) => ({
        ...row,
        codePreview: row.code.split("\n").slice(0, 3),
      }));
    }),
});
