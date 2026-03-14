# DevRoast - AGENTS.md

## Project

Code review app that roasts your code brutally. Submit code, get scored and roasted.

## Tech Stack

- Next.js 16 (App Router)
- Tailwind CSS v4
- Radix UI (primitives)
- Shiki (syntax highlighting)

## Patterns

### UI Components

- Located in `src/components/ui/`
- Use `tailwind-variants` (tv) for variants
- Use composition pattern (Root, Title, Description, etc.)
- Don't use twMerge - pass className to tv() directly
- Colors: use hex values directly (e.g., `#10B981`)

### Server/Client Components

- Server: async components (CodeBlock with shiki)
- Client: interactive components (Toggle with radix-ui)

### Styling

- Font: JetBrains Mono for code, system sans for text
- Theme colors in `src/app/globals.css` @theme
- Dark theme: bg `#0a0a0a`, text `#f2f3f0`

## Files

- `src/app/` - Next.js pages
- `src/components/ui/` - Reusable UI components
