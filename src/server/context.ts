import { avg, count, desc } from "drizzle-orm";
import { db } from "@/db";
import { submissions } from "@/db/schema";

export async function createTRPCContext() {
  return {
    db,
  };
}

export type Context = Awaited<ReturnType<typeof createTRPCContext>>;
