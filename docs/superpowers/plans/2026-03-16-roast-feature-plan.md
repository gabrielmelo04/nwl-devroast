# Roast Feature Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implementar a funcionalidade de criação de roasts onde usuários enviam código, recebem análise da IA via Groq, e podem visualizar os resultados.

**Architecture:** tRPC mutation para criar roasts + Groq API integration + página de resultados server component.

**Tech Stack:** Next.js 16, tRPC, Drizzle ORM, Groq API

---

## Chunk 1: Groq Integration

### Task 1: Create Groq integration library

**Files:**
- Create: `src/lib/groq.ts`

- [ ] **Step 1: Create groq.ts with API function**

```typescript
import { z } from "zod";

const IssueSchema = z.object({
  type: z.enum(["critical", "warning", "good"]),
  title: z.string(),
  description: z.string(),
});

const GroqResponseSchema = z.object({
  score: z.number().min(0).max(10),
  feedback: z.string(),
  issues: z.array(IssueSchema),
  suggestedFix: z.string(),
});

export async function callGroqApi(
  code: string,
  language: string,
  roastMode: "honest" | "sarcastic"
): Promise<z.infer<typeof GroqResponseSchema>> {
  const GROQ_API_KEY = process.env.GROQ_API_KEY;
  
  if (!GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY not configured");
  }

  const systemPrompt = roastMode === "sarcastic"
    ? `You are a senior developer who is sarcastically brutal. Critique this code as if you were extremely annoyed. Use funny analogies. Rate from 0-10 where 10 is absolutely terrible.`
    : `You are a helpful code reviewer. Provide constructive feedback. Rate from 0-10 where 10 is absolutely terrible.`;

  const userPrompt = `Analyze this code and respond ONLY with valid JSON (no markdown):

{
  "score": number,
  "feedback": "summary in 1 sentence",
  "issues": [{"type": "critical|warning|good", "title": "...", "description": "..."}],
  "suggestedFix": "corrected code"
}

Language: ${language}
Code:
\`\`\`
${code}
\`\`\``;

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${GROQ_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    throw new Error(`Groq API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content;
  
  try {
    const parsed = JSON.parse(content);
    return GroqResponseSchema.parse(parsed);
  } catch {
    throw new Error("Failed to parse Groq response");
  }
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`

- [ ] **Step 3: Commit**

```bash
git add src/lib/groq.ts
git commit -m "feat: add Groq API integration for code analysis"
```

---

## Chunk 2: tRPC Router

### Task 2: Create roast router

**Files:**
- Create: `src/server/api/routers/roast.ts`
- Modify: `src/server/api/router.ts`

- [ ] **Step 1: Create roast.ts router**

```typescript
import { eq } from "drizzle-orm";
import { z } from "zod";
import { publicProcedure, router } from "../trpc";
import { db } from "@/db";
import { submissions } from "@/db/schema";
import { callGroqApi } from "@/lib/groq";

export const roastRouter = router({
  create: publicProcedure
    .input(z.object({
      code: z.string().min(1).max(5000),
      language: z.string(),
      roastMode: z.enum(["honest", "sarcastic"]),
    }))
    .mutation(async ({ input }) => {
      const analysis = await callGroqApi(input.code, input.language, input.roastMode);
      
      const [submission] = await db.insert(submissions).values({
        code: input.code,
        language: input.language,
        roastMode: input.roastMode,
        score: Math.round(analysis.score * 10),
        feedback: analysis.feedback,
      }).returning();
      
      return { id: submission.id };
    }),

  getById: publicProcedure
    .input(z.object({ id: z.string().uuid() }))
    .query(async ({ input }) => {
      const [submission] = await db.select().from(submissions).where(eq(submissions.id, input.id));
      return submission || null;
    }),
});
```

- [ ] **Step 2: Add roastRouter to main router**

Modify `src/server/api/router.ts`:

```typescript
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
```

- [ ] **Step 3: Verify TypeScript compiles**

Run: `npx tsc --noEmit`

- [ ] **Step 4: Commit**

```bash
git add src/server/api/routers/roast.ts src/server/api/router.ts
git commit -m "feat: add roast router with create and getById"
```

---

## Chunk 3: Homepage Frontend

### Task 3: Connect homepage to mutation

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Update imports**

Add at top:
```typescript
import { useRouter } from "next/navigation";
import { trpc } from "@/trpc/provider";
```

- [ ] **Step 2: Add router and mutation**

Inside Home component, add:
```typescript
const router = useRouter();
const createRoast = trpc.roast.create.useMutation({
  onSuccess: (data) => {
    router.push(`/roast/${data.id}`);
  },
});
```

- [ ] **Step 3: Update button with mutation**

Change button to:
```typescript
<Button 
  disabled={!roastMode || isOverLimit || !code || createRoast.isPending}
  onClick={() => createRoast.mutate({ code, language: "javascript", roastMode: roastMode ? "sarcastic" : "honest" })}
>
  {createRoast.isPending ? "$ analisando..." : "$ roast_my_code"}
</Button>
```

Note: You'll need to add `language` state. Add after other useState:
```typescript
const [language, setLanguage] = useState("javascript");
```

And add onLanguageChange to CodeEditor:
```typescript
onLanguageChange={(lang) => setLanguage(lang || "javascript")}
```

- [ ] **Step 4: Verify TypeScript compiles**

Run: `npx tsc --noEmit`

- [ ] **Step 5: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat: connect homepage to roast mutation"
```

---

## Chunk 4: Result Page

### Task 4: Update roast page to fetch from database

**Files:**
- Modify: `src/app/roast/[id]/page.tsx`

- [ ] **Step 1: Read current page content**

The page currently has mock data. Need to update to fetch from database.

- [ ] **Step 2: Convert to async function and fetch data**

Replace entire file content:

```typescript
import { createCaller } from "@/trpc/server";
import { ScoreRing } from "@/components/ui/score-ring";
import { notFound } from "next/navigation";

async function getRoast(id: string) {
  const caller = await createCaller();
  return caller.roast.getById({ id });
}

export default async function RoastPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const roast = await getRoast(id);
  
  if (!roast) {
    notFound();
  }

  // Parse feedback JSON from Groq (stored as text)
  let issues: Array<{type: string; title: string; description: string}> = [];
  let suggestedFix = "";
  let feedback = roast.feedback;
  
  try {
    const parsed = JSON.parse(roast.feedback);
    issues = parsed.issues || [];
    suggestedFix = parsed.suggestedFix || "";
    feedback = parsed.feedback || roast.feedback;
  } catch {
    // Feedback is plain text, use as is
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      {/* ... existing UI with mockData replaced by roast variable */}
    </main>
  );
}
```

- [ ] **Step 3: Update all mockData references**

Replace all `mockData.*` with `roast.*`:
- `mockData.score` → `roast.score / 10` (score is stored as integer 0-100)
- `mockData.feedback` → `feedback`
- `mockData.language` → `roast.language`
- `mockData.code` → `roast.code`
- `mockData.issues` → `issues`
- `mockData.suggestedFix` → `suggestedFix`

For verdict, compute:
```typescript
const verdict = roast.score <= 30 ? "excellent" : roast.score <= 50 ? "decent" : roast.score <= 70 ? "needs_work" : "needs_serious_help";
```

- [ ] **Step 4: Verify TypeScript compiles**

Run: `npx tsc --noEmit`

- [ ] **Step 5: Commit**

```bash
git add src/app/roast/[id]/page.tsx
git commit -m "feat: connect roast page to database"
```

---

## Verification

- [ ] Add `GROQ_API_KEY` to `.env` file
- [ ] Run `npm run dev`
- [ ] Submit code on homepage
- [ ] Verify redirect to roast page
- [ ] Verify data is displayed correctly
- [ ] Check database has new submission
