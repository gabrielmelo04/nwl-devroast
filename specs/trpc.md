# Especificação: tRPC + Next.js App Router

## Visão Geral

Implementar tRPC como camada de API com integração completa ao Next.js App Router, incluindo SSR/server components e TanStack Query.

---

## Estrutura de Arquivos

```
src/
  server/
    api/
      router.ts       # Router principal
      routers/        # Routers individuais
      trpc.ts         # Inicialização tRPC
    context.ts        # Contexto do tRPC
  app/
    api/trpc/[trpc]/
      route.ts        # Handler da API
  trpc/
    client.ts         # Client tRPC para server components
    server.ts        # Server tRPC para server components
    provider.tsx      # Provider React (client)
```

---

## Instalação

```bash
npm install @trpc/server @trpc/client @trpc/tanstack-react-query @tanstack/react-query
npm install server-only
```

---

## To-Dos

- [x] **Instalar dependências**: @trpc/*, @tanstack/react-query, server-only
- [x] **Criar contexto**: src/server/context.ts
- [x] **Criar inicialização tRPC**: src/server/api/trpc.ts
- [x] **Criar router**: src/server/api/router.ts com metrics router
- [x] **Criar API handler**: src/app/api/trpc/[trpc]/route.ts
- [x] **Setup server tRPC**: src/trpc/server.ts (caller)
- [x] **Criar provider**: src/trpc/provider.tsx
- [x] **Integrar no layout**: Wrapp children com TRPCProvider
- [x] **Criar metrics router**: getGlobalMetrics procedure
- [x] **Integrar na homepage**: Componente Metrics com React Query hooks
