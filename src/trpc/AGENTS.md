# tRPC Client Patterns

## Provider Setup

O provider deve envolver toda a aplicação no layout:

```tsx
// src/app/layout.tsx
import { TRPCProvider } from "@/trpc/provider";

export default function RootLayout({ children }) {
  return (
    <TRPCProvider>
      {children}
    </TRPCProvider>
  );
}
```

## Client Component

Usar hooks do React Query através do provider:

```tsx
// src/components/example.tsx
"use client";

import { trpc } from "@/trpc/provider";

export function Example() {
  const { data, isLoading } = trpc.route.procedure.useQuery();
  
  if (isLoading) return <div>Loading...</div>;
  
  return <div>{data}</div>;
}
```

## Server Component

Usar caller para queries server-side:

```tsx
// src/components/example.tsx
import { createCaller } from "@/trpc/server";

export async function Example() {
  const caller = await createCaller();
  const data = await caller.route.procedure();
  
  return <div>{data}</div>;
}
```

## Arquivos

- `src/trpc/provider.tsx` - React Query + tRPC Provider
- `src/trpc/server.ts` - Caller para server components
- `src/trpc/query-client.ts` - QueryClient config
