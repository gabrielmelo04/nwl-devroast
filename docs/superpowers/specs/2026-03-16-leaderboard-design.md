# Leaderboard Page Design

**Date:** 2026-03-16  
**Status:** Approved  
**Owner:** Backend + Frontend Implementation

## Overview

Implementar a página completa de leaderboard em `/leaderboard` que exibe os 20 piores códigos submetidos, ordenados por score (maior score = pior código primeiro). A página deve seguir o mesmo padrão visual do shame leaderboard da homepage: collapsible com syntax highlighting.

## Goals

- Exibir 20 piores submissions do banco de dados
- Ordenar por score decrescente (pior código primeiro)
- Reutilizar componentes existentes (CodeBlockWrapper, Collapsible)
- Server-side rendering com dados do banco

## Architecture

### Backend (tRPC)

Modificar o router existente `src/server/api/routers/leaderboard.ts`:

```typescript
import { z } from "zod";
// ... imports existentes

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

**Changes:**
- Adicionar input validation com Zod ( já está importado no arquivo)
- Adicionar parâmetro `limit` com default 20
- Mudar `.limit(3)` para `.limit(input.limit)`

### Frontend (Page)

A página será um **Server Component** que importa e reutiliza o componente cliente `Leaderboard` existente, passando os dados via props ou utilizando o hook com o parâmetro limit.

**Nota:** O componente `Leaderboard` existente em `src/components/leaderboard.tsx` é um Client Component que usa `trpc.leaderboard.getWorstSubmissions.useQuery()`. A implementação pode:

1. **Opção recomendada:** Reutilizar o componente cliente `Leaderboard` (já faz fetching automático)
2. **Alternativa:** Criar um Server Component que faz fetch via caller e passa dados como props

**Abordagem selecionada:** Opção 1 - reutilizar o componente cliente com novo endpoint que aceita limit.

**Arquivo:** `src/app/leaderboard/page.tsx`

**Estrutura:**

1. **Header** - Título "shame_leaderboard" + estatísticas globais
2. **Lista** - 20 entries com collapsible (usar componente `Leaderboard` existente ou similar)
3. **Syntax Highlighting** - Via `CodeBlockWrapper` existente

### Data Flow

```
LeaderboardPage (Server Component)
  └── Import: Leaderboard component (Client)
      └── trpc.leaderboard.getWorstSubmissions.useQuery({ limit: 20 })
      └── trpc.metrics.getGlobalMetrics.useQuery()
          └── Render com os dados
```

**Nota:** O componente cliente `Leaderboard` existente faz fetching automaticamente. A página só precisa renderizar o header com estatísticas e o componente Leaderboard.

## Components

### Reutilizados

- `CodeBlockWrapper` - `src/components/ui/code-block-wrapper.tsx`
- `LeaderboardRow*` components - `src/components/ui/leaderboard-row.tsx`
- Base UI Collapsible - `@base-ui/react/collapsible`
- Lucide icons (ChevronDown, ChevronRight)

### Novas Implementações

Nenhuma. Todo o UI já existe.

## Data Schema

### getWorstSubmissions Response

```typescript
{
  id: string;
  score: number;
  code: string;
  language: string;
  createdAt: Date;
  codePreview: string[];
}
```

### getGlobalMetrics Response

```typescript
{
  totalSubmissions: number;
  averageScore: number;
}
```

## UI/UX

### Layout

- Container: `max-w-[960px] mx-auto px-10 pt-12`
- Cada entry: borda `border-[#2A2A2A]`, bg `bg-[#171717]`
- Header com rank, score, language
- Corpo com código (collapsible)
- Altura fixa do código visível: 120px

### Visual

- Fonte: JetBrains Mono
- Cores: seguir o tema existente (`#0A0A0A`, `#171717`, `#2A2A2A`, `#10B981`, `#EF4444`)
- Rank 1: cor `#F59E0B` (dourado)

## Error Handling

- Se carregando: exibir skeleton (já implementado em `LeaderboardSkeleton`)
- Se erro na query: exibir erro via error boundary
- Se não houver submissions: o componente já exibe skeleton vazio

## Acceptance Criteria

1. Página `/leaderboard` exibe exatamente 20 entries
2. Entries ordenadas por score decrescente
3. Cada entry tem collapsible funcionando (3 linhas preview, clique expande)
4. Syntax highlighting aplicado ao código
5. Header mostra total de submissions e average score
6. Server-side rendering (dados vindos do banco, não mock)
