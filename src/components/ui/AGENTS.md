# Padrões de Componentes UI

## Estrutura

Cada componente deve seguir esta estrutura:

```tsx
import { type HTMLAttributes, forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const componentVariants = tv({
  base: "classes base",
  variants: {
    variant: {
      default: "classes default",
      secondary: "classes secondary",
    },
    size: {
      default: "classes size default",
      sm: "classes sm",
      lg: "classes lg",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export interface ComponentProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof componentVariants> {}

const Component = forwardRef<HTMLDivElement, ComponentProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        className={componentVariants({ variant, size, className })}
        ref={ref}
        {...props}
      />
    );
  },
);

Component.displayName = "Component";

export { Component, componentVariants };
```

## Padrão de Composição

Para componentes com múltiplas partes (como AnalysisCard, LeaderboardRow, Navbar, DiffLine), usar composição com sub-componentes:

```tsx
// AnalysisCard Exemplo
const AnalysisCardRoot = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={analysisCardVariants({ className })} {...props}>
        {children}
      </div>
    );
  },
);
AnalysisCardRoot.displayName = "AnalysisCardRoot";

const AnalysisCardTitle = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <p ref={ref} className={analysisCardTitleVariants({ className })} {...props}>
        {children}
      </p>
    );
  },
);
AnalysisCardTitle.displayName = "AnalysisCardTitle";

// Exportar todos os sub-componentes
export {
  AnalysisCardRoot,
  AnalysisCardTitle,
  // ...
};
```

Uso:
```tsx
<AnalysisCardRoot>
  <AnalysisCardTitle>Title</AnalysisCardTitle>
  <AnalysisCardDescription>Description</AnalysisCardDescription>
</AnalysisCardRoot>
```

## Regras

1. **Não usar twMerge** - Passar `className` diretamente para `tv()` via propriedade
2. **Sempre usar forwardRef** - Para compatibilidade com ref
3. **Sempre exportar o componente e as variants** - Para uso externo
4. **Usar VariantProps do tailwind-variants** - Para tipagem das props
5. **displayName** - Sempre definir para melhor debugging
6. **Cores** - Usar valores hexadecimais explícitos (ex: `#10B981`)

## Server Components

Para componentes que usam bibliotecas client-side (shiki, radix-ui), criar como Server Component usando `async function` quando possível.

## Radix UI

Para comportamentos interativos (toggle, dropdown, etc), usar primitivos do @radix-ui/react-*. Não instalar @base-ui-components.
