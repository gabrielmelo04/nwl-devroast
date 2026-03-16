# Server Patterns

## tRPC

### Estrutura

```
src/server/
  context.ts        # Contexto (db, session)
  api/
    trpc.ts        # Inicialização (t, router, procedure)
    router.ts      # Router principal
    routers/       # Routers individuais
```

### Criar um Router

```typescript
// src/server/api/routers/example.ts
import { router, publicProcedure } from "../trpc";

export const exampleRouter = router({
  getData: publicProcedure.query(async () => {
    // sua lógica aqui
    return data;
  }),
});
```

### Adicionar ao Router Principal

```typescript
// src/server/api/router.ts
import { router } from "./trpc";
import { exampleRouter } from "./routers/example";

export const appRouter = router({
  example: exampleRouter,
});
```

### Usar no Client

```typescript
// Client component
import { trpc } from "@/trpc/provider";

const { data } = trpc.example.getData.useQuery();
```

### Usar no Server Component

```typescript
// Server component
import { createCaller } from "@/trpc/server";

async function ServerComponent() {
  const caller = await createCaller();
  const data = await caller.example.getData();
}
```

### Múltiplas Queries em Paralelo

```typescript
// Server component com Promise.all
async function ServerComponent() {
  const caller = await createCaller();
  const [data1, data2] = await Promise.all([
    caller.example.getData1(),
    caller.example.getData2(),
  ]);
}
```

## Database (Drizzle)

### Queries Sem Relations

```typescript
import { db } from "@/db";
import { submissions } from "@/db/schema";

const result = await db
  .select({ col: submissions.col })
  .from(submissions);
```
