import "server-only";
import { cache } from "react";
import { appRouter } from "@/server/api/router";
import { createTRPCContext } from "@/server/context";
import { makeQueryClient } from "./query-client";

export const getQueryClient = cache(makeQueryClient);

export async function createCaller() {
  const ctx = await createTRPCContext();
  return appRouter.createCaller(ctx);
}
