# Leaderboard Page Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implementar a página completa de leaderboard em `/leaderboard` que exibe os 20 piores códigos submetidos, ordenados por score.

**Architecture:** Modificar o router tRPC existente para aceitar parâmetro limit, e atualizar a página para usar dados reais do banco ao invés de mock.

**Tech Stack:** Next.js 16 (App Router), tRPC, Drizzle ORM, Base UI Collapsible

---

## File Structure

- `src/server/api/routers/leade rboard.ts` - Modificar para aceitar limit
- `src/app/leaderboard/page.tsx` - Atualizar para usar dados reais

---

## Chunk 1: Backend - Adicionar parâmetro limit ao tRPC

### Task 1: Modificar tRPC router

**Files:**
- Modify: `src/server/api/routers/leaderboard.ts:1-25`

- [ ] **Step 1: Adicionar import do Zod**

Arquivo: `src/server/api/routers/leaderboard.ts`

Adicionar na linha 1:
```typescript
import { z } from "zod";
```

- [ ] **Step 2: Modificar getWorstSubmissions para aceitar limit**

Substituir a procedure atual (linhas 7-24):

```typescript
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
```

- [ ] **Step 3: Verificar se compila**

Run: `npm run typecheck` ou `npx tsc --noEmit`

- [ ] **Step 4: Commit**

```bash
git add src/server/api/routers/leaderboard.ts
git commit -m "feat: add limit param to getWorstSubmissions"
```

---

## Chunk 2: Frontend - Atualizar página do leaderboard

### Task 2: Atualizar página para usar dados reais

**Files:**
- Modify: `src/app/leaderboard/page.tsx:1-145`

- [ ] **Step 1: Substituir dados mock por componente Leaderboard**

Substituir todo o conteúdo do arquivo (manter "use client" e imports necessários):

```tsx
"use client";

import { Leaderboard } from "@/components/leaderboard";
import { trpc } from "@/trpc/provider";

function LeaderboardPageContent() {
  const { data: metrics, isLoading: metricsLoading } =
    trpc.metrics.getGlobalMetrics.useQuery();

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

        <Leaderboard />
      </div>
    </main>
  );
}

export default function LeaderboardPage() {
  return <LeaderboardPageContent />;
}
```

- [ ] **Step 2: Remover dados mock do topo do arquivo**

Remover as linhas 1-54 (const leaderboardData = [...] )

- [ ] **Step 3: Verificar se compila**

Run: `npm run typecheck`

- [ ] **Step 4: Commit**

```bash
git add src/app/leaderboard/page.tsx
git commit -m "feat: connect leaderboard page to backend"
```

---

## Verification

- [ ] Acessar `/leaderboard` no browser
- [ ] Verificar que exibe 20 entries (se houver dados no banco)
- [ ] Verificar que cada entry é colapsável
- [ ] Verificar que syntax highlighting funciona
- [ ] Verificar métricas no header (total submissions, avg score)
