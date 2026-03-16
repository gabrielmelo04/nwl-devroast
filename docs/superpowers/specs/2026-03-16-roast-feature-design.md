# Roast Feature Design

**Date:** 2026-03-16  
**Status:** Approved  
**Owner:** Implementation

## Overview

Implementar a funcionalidade de criação de roasts onde usuários enviam código, recebem análise sarcástica ou honesta da IA, e podem visualizar os resultados.

## Goals

- Permitir submissão de código via homepage
- Integrar com Groq API para análise de código
- Suportar dois modos: honest e sarcastic
- Salvar submissions no banco de dados
- Exibir resultados em página dedicada

## Architecture

### Backend (tRPC Router)

**Arquivo:** `src/server/api/routers/roast.ts`

```typescript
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
      // 1. Chamar Groq API
      const analysis = await callGroqApi(input.code, input.language, input.roastMode);
      
      // 2. Salvar no banco
      const [submission] = await db.insert(submissions).values({
        code: input.code,
        language: input.language,
        roastMode: input.roastMode,
        score: analysis.score,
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

**Adicionar ao router principal:** `src/server/api/router.ts`
```typescript
import { roastRouter } from "./routers/roast";

export const appRouter = router({
  // ... existing routers
  roast: roastRouter,
});

### Groq Integration

**Arquivo:** `src/lib/groq.ts`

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

### Error Handling

- Try/catch around Groq API call
- Throw descriptive error if API fails
- Return null if submission not found in getById

### Frontend (Homepage)

**Mudanças em:** `src/app/page.tsx`

- Importar `useRouter` de `next/navigation`
- Importar `trpc` de `@/trpc/provider`
- Mutation chamar `trpc.roast.create.useMutation()`
- Loading state: desabilitar botão + texto "analisando..."
- Redirect usando `router.push(\`/roast/${result.id}\`)` após sucesso

### Result Page (`/roast/[id]`)

- Server Component
- Busca dados do banco via `createCaller().roast.getById({ id })`
- Sem cache (dados únicos por ID)

## Data Schema

### Submissions (already exists)

```typescript
{
  id: uuid,
  code: text,
  language: varchar(50),
  score: integer,
  feedback: text,
  roastMode: enum("honest", "sarcastic"),
  createdAt: timestamp
}
```

## Environment Variables

```
GROQ_API_KEY=your_groq_api_key
```

## Acceptance Criteria

1. Usuário pode submeter código na homepage
2. Modo roast (honest/sarcastic) funciona corretamente
3. Loading state aparece durante análise
4. Página de resultado exibe todos os dados
5. Dados são salvos no banco
