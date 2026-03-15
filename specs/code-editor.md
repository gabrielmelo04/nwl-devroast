# Especificação: Editor de Código com Syntax Highlighting

## Visão Geral

Editor de código editável para a homepage que permite:
- Digitar/colar código
- Detecção automática de linguagem
- Seleção manual de linguagem
- Syntax highlighting em tempo real

## Análise do Ray.so

### Stack identificada em clones
- **Highlight.js** - Syntax highlighting
- **React Simple Code Editor** - Editor editável leve
- **Shadcn UI / Radix UI** - Componentes
- **Zustand** - State management

### Abordagem do Ray.so
O ray.so usa highlight.js para o highlighting (não Shiki), que possui detecção automática de linguagem nativa.

---

## Opções de Implementação

### 1. Highlight.js + Editor Simples

| Prós | Contras |
|------|---------|
| Auto-detecção nativa de linguagem | Menos preciso que Shiki |
| Leve (~22KB) | Depende de JS cliente |
| 190+ linguagens | Tema diferente do VS Code |
| Bem documentado | |

### 2. Shiki (já usado no projeto) + CodeMirror 6

| Prós | Contras |
|------|---------|
| Mesmo motor do VS Code | Sem auto-detecção nativa |
| Server-side rendering possível | CodeMirror precisa de config |
| Alta qualidade de highlight | Mais complexo |

### 3. Monaco Editor

| Prós | Contras |
|------|---------|
| Mesmo do VS Code | Muito pesado (~3MB) |
| Excelente para edição | Overkill para simples colar |
| IntelliSense incluso | Bundle size grande |

### 4. CodeMirror 6

| Prós | Contras |
|------|---------|
| Modular e extensível | Setup mais complexo |
| Leve | Requer configuração de linguagens |
| Bom suporte a React | |

---

## Recomendação

**Abordagem Híbrida:**

1. **Editor**: Usar `react-simple-code-editor` (leve, ~3KB)
2. **Syntax Highlighting**: Combinar `highlight.js` (para detecção auto + highlighting cliente)
3. **Detecção de Linguagem**: Usar `highlight.js` (já tem auto-detecção) ou `flourite` (para mais controle)

Alternativa: Usar Shiki existente + implementar editor com `CodeMirror 6` para visualização apenas

---

## Bibliotecas Necessárias

### Opção Híbrida (Recomendada)
```bash
npm install react-simple-code-editor highlight.js
```

### Opção Shiki + CodeMirror
```bash
npm install @codemirror/view @codemirror/state @codemirror/lang-javascript @codemirror/lang-python
# + linguagens adicionais conforme necessário
```

### Detecção de Linguagem
```bash
npm install flourite  # 22 linguagens, sem deps
# ou
npm install @vscode/vscode-languagedetection  # ML-based
```

---

## To-Dos

- [x] **Avaliar qual abordagem seguir**: Highlight.js com detecção automática
- [x] **Definir linguagens suportadas**: 16 linguagens principais (JS, TS, Python, Rust, Go, etc.)
- [x] **Decidir UX de detecção**: Ao colar/digitar, detecta automaticamente + opção manual
- [x] **Criar componente CodeEditor**: Implementado em src/components/ui/code-editor.tsx
- [x] **Integrar detecção de linguagem**: hljs.highlightAuto para detecção automática
- [x] **Estilização**: Tema dark seguindo o padrão do projeto
- [x] **Considerar SSR**: Componente funciona em cliente (react-simple-code-editor é cliente)

---

## Decisões Tomadas

1. **Biblioteca**: Highlight.js (detecção automática nativa, leve, mesma abordagem do ray.so)
2. **Linguagens**: 16 linguagens principais (JS, TS, Python, Rust, Go, Java, C++, C, C#, PHP, Ruby, Swift, Kotlin, SQL, HTML, CSS)
3. **Recursos avançados**: Não necessários (apenas syntax highlighting)
4. **Detecção automática**: Automático ao colar/digitar, com opção de sobrescrever manualmente
