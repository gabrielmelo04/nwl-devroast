# Especificação: Drizzle ORM + PostgreSQL

## Visão Geral

Implementação do banco de dados PostgreSQL com Drizzle ORM para persistência das submissões de código e análises do DevRoast.

---

## Docker Compose

### docker-compose.yml

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    container_name: devroast_db
    environment:
      POSTGRES_USER: devroast
      POSTGRES_PASSWORD: devroast123
      POSTGRES_DB: devroast
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

### Variáveis de Ambiente (.env)

```env
DATABASE_URL=postgresql://devroast:devroast123@localhost:5432/devroast
```

---

## Schema do Banco

### Enum: RoastMode

```typescript
export const roastModeEnum = pgEnum('roast_mode', ['honest', 'sarcastic']);
```

### Tabela: submissions

Tabela principal que armazena as submissões de código.

```typescript
export const submissions = pgTable('submissions', {
  id: uuid('id').primaryKey().defaultRandom(),
  code: text('code').notNull(),
  language: varchar('language', { length: 50 }).notNull(),
  score: integer('score').notNull(),
  feedback: text('feedback').notNull(),
  roastMode: roastModeEnum('roast_mode').notNull().default('honest'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});
```

### Tabela: leaderboard

Rankings agregados derivados das submissões (para performance).

```typescript
export const leaderboard = pgTable('leaderboard', {
  id: uuid('id').primaryKey().defaultRandom(),
  totalSubmissions: integer('total_submissions').notNull().default(0),
  averageScore: real('average_score').notNull().default(0),
  bestScore: integer('best_score').notNull().default(0),
  worstScore: integer('worst_score').notNull().default(0),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});
```

---

## Estrutura de Arquivos

```
src/
  db/
    index.ts          # Configuração da conexão
    schema.ts         # Definição de tabelas e enums
    migrations/        # Migrations do Drizzle
    seed.ts           # Dados iniciais (opcional)
```

---

## To-Dos

- [x] **Configurar Docker Compose**: Criar docker-compose.yml com PostgreSQL
- [x] **Instalar dependências Drizzle**: `npm install drizzle-orm pg` e `npm install -D drizzle-kit`
- [x] **Criar configuração do Drizzle**: drizzle.config.ts com casing: "snake_case"
- [x] **Definir schema**: Criar src/db/schema.ts com tabelas e enums
- [x] **Criar conexão**: Implementar src/db/index.ts
- [x] **Atualizar package.json**: Adicionar scripts de db (push, migrate, generate, studio)
- [ ] **Testar conexão**: Rodar `docker-compose up -d` e testar se conecta ao banco local

---

## Scripts npm

```json
{
  "db:generate": "drizzle-kit generate",
  "db:push": "drizzle-kit push",
  "db:migrate": "drizzle-kit migrate",
  "db:studio": "drizzle-kit studio"
}
```

---

## Considerações

1. **Anonimização**: Sem dados de usuário, apenas código submetido
2. **Leaderboard**: Alterado para por linguagem (language) para permitir ranking por linguagem
3. **Índices**: Nenhum índice criado - chaves primárias já têm índices implícitos no PostgreSQL
4. **Casing**: Configurado `casing: "snake_case"` no drizzle.config.ts para conversão automática
5. **Queries**: Sem relations nativas do Drizzle - usar SQL raw para joins

---

## Decisões Tomadas

1. **Casing**: Usar configuração `snake_case` para não escrever nomes de colunas duas vezes
2. **Relations**: Sem relations nativas do Drizzle - queries manuais
3. **Índices**: Apenas os implícitos em chaves primárias
