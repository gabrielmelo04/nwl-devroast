import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { submissions } from "@/db/schema";
import { callGroqApi } from "@/lib/groq";
import { publicProcedure, router } from "../trpc";

export const roastRouter = router({
  create: publicProcedure
    .input(
      z.object({
        code: z.string().min(1).max(5000),
        language: z.string(),
        roastMode: z.enum(["honest", "sarcastic"]),
      }),
    )
    .mutation(async ({ input }) => {
      const analysis = await callGroqApi(
        input.code,
        input.language,
        input.roastMode,
      );

      const [submission] = await db
        .insert(submissions)
        .values({
          code: input.code,
          language: input.language,
          roastMode: input.roastMode,
          score: Math.round(analysis.score * 10),
          feedback: JSON.stringify(analysis),
        })
        .returning();

      return { id: submission.id };
    }),

  getById: publicProcedure
    .input(z.object({ id: z.string().uuid() }))
    .query(async ({ input }) => {
      const [submission] = await db
        .select()
        .from(submissions)
        .where(eq(submissions.id, input.id));
      return submission || null;
    }),
});
