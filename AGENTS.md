# DevRoast - AGENTS.md

## Project

Code review app that roasts your code brutally. Submit code, get scored and roasted.

## Tech Stack

- Next.js 16 (App Router)
- Tailwind CSS v4
- Base UI (primitives)
- Shiki (syntax highlighting)
- tRPC + TanStack Query
- Drizzle ORM + PostgreSQL

## Patterns

### UI Components

- Located in `src/components/ui/`
- Use `tailwind-variants` (tv) for variants
- Use composition pattern (Root, Title, Description, etc.)
- Don't use twMerge - pass className to tv() directly
- Colors: use hex values directly (e.g., `#10B981`)

### Server/Client Components

- Server: async components (CodeBlock with shiki)
- Client: interactive components (Toggle with base-ui)

### Styling

- Font: JetBrains Mono for code, system sans for text
- Theme colors in `src/app/globals.css` @theme
- Dark theme: bg `#0a0a0a`, text `#f2f3f0`

### Base UI

- Use `@base-ui/react` for interactive primitives (Collapsible, Accordion, etc.)
- Don't install @base-ui-components - use @base-ui/react

### Styling

- Font: JetBrains Mono for code, system sans for text
- Theme colors in `src/app/globals.css` @theme
- Dark theme: bg `#0a0a0a`, text `#f2f3f0`

### tRPC + Next.js

- API routes in `src/app/api/trpc/[trpc]/route.ts`
- Routers in `src/server/api/routers/`
- Context in `src/server/context.ts`
- Provider wraps app in `src/trpc/provider.tsx`
- Server Components: use caller from `src/trpc/server.ts`
- Client Components: use hooks from `src/trpc/provider.tsx`

### Database (Drizzle)

- Schema in `src/db/schema.ts`
- Connection in `src/db/index.ts`
- Config in `drizzle.config.ts` with `casing: "snake_case"`
- No relations - write raw queries with joins
- Migrations via `drizzle-kit`

## Files

- `src/app/` - Next.js pages
- `src/components/ui/` - Reusable UI components
- `src/components/` - Feature components (metrics, etc.)
- `src/server/` - Backend (tRPC routers, DB)
- `src/trpc/` - tRPC client setup
- `src/db/` - Database schema and connection
- `specs/` - Feature specifications

## Feature Specs

Before implementing a new feature:
1. Create `specs/[feature-name].md`
2. Document decisions, structure, to-dos
3. Implement
4. Update to-dos as completed
