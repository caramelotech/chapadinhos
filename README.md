# Chapadinhos

Desafios de atividade física entre amigos: cada pessoa registra o que fez, soma pontos e acompanha o placar.

🚧 Em construção: as telas já existem, mas ainda mostram dados de exemplo. Só o login já usa o Supabase.

## Como rodar

Você precisa do Node.js 20 ou maior e de um projeto no [Supabase](https://supabase.com), que cuida do banco de dados e do login.

**1. Instale as dependências**

```bash
npm install
```

**2. Configure as variáveis de ambiente**

```bash
cp .env.local.example .env.local
```

Preencha o `.env.local` com a URL e a chave anônima do seu projeto no Supabase.

**3. Crie as tabelas**

Rode o conteúdo de `supabase/migrations/001_auth_tables.sql` no SQL Editor do Supabase. Se você usa a CLI, vincule o projeto e rode `supabase db push`.

**4. Suba o projeto**

```bash
npm run dev
```

Abra http://localhost:3000.

## Comandos

| Comando            | O que faz                                        |
| ------------------ | ------------------------------------------------ |
| `npm run dev`      | Sobe o projeto na sua máquina                    |
| `npm run build`    | Gera a versão de produção                        |
| `npm run start`    | Roda a versão de produção                        |
| `npm run lint`     | Verifica o código com o Biome                    |
| `npm run lint:fix` | Corrige o que for automático                     |
| `npm run format`   | Formata o código                                 |
| `npm run test`     | Roda o Vitest (ainda não há testes escritos)     |
| `npm run test:e2e` | Roda o Playwright (ainda não há testes escritos) |

## Estrutura

```
chapadinhos/
├── src/
│   ├── app/               - Páginas (Next.js App Router)
│   ├── components/        - Componentes React reutilizáveis
│   ├── lib/
│   │   ├── supabase/      - Clientes Supabase (browser, server, middleware)
│   │   └── query-client   - Provider do TanStack Query
│   ├── schemas/           - Schemas de validação Zod
│   ├── helpers/           - Utilitários
│   └── tests/             - Configuração dos testes
├── public/                - Assets estáticos
├── specs/                 - Documentação técnica e especificações
└── supabase/
    └── migrations/        - Migrações SQL do banco de dados
```

Feito com Next.js 15, TypeScript, Tailwind CSS, Supabase, TanStack Query e Zod.

## Banco de dados

A migração `001_auth_tables.sql` cria:

- **`public.profiles`** - perfil de cada usuário (estende `auth.users` via FK com cascade delete)
- **RLS** - qualquer pessoa pode ler; cada usuário só escreve no próprio perfil
- **Trigger `on_auth_user_created`** - cria o perfil automaticamente ao registrar, usando `display_name` dos metadados do signup
- **Trigger `profiles_set_updated_at`** - mantém `updated_at` atualizado

### Estrutura da tabela `profiles`

| Coluna         | Tipo          | Descrição                    |
| -------------- | ------------- | ---------------------------- |
| `id`           | `uuid` PK     | FK para `auth.users(id)`     |
| `display_name` | `text`        | Nome exibido publicamente    |
| `username`     | `text` unique | Identificador único opcional |
| `avatar_url`   | `text`        | URL do avatar                |
| `bio`          | `text`        | Descrição do perfil          |
| `created_at`   | `timestamptz` | Data de criação              |
| `updated_at`   | `timestamptz` | Última atualização           |

## Design system

O visual se chama **Kinetic Brutalism**: alto contraste, títulos grandes e camadas de tom no lugar de bordas.

### Paleta de cores

| Token               | Valor     | Uso                                 |
| ------------------- | --------- | ----------------------------------- |
| `surface`           | `#121416` | Fundo base (nível 0)                |
| `surface-low`       | `#1a1c1e` | Seções e header/sidebar (nível 1)   |
| `surface-container` | `#1e2022` | Cards e painéis (nível 2)           |
| `surface-high`      | `#282a2c` | Estado interativo/ativo (nível 3)   |
| `surface-lowest`    | `#0e1012` | Fundo de inputs                     |
| `primary-lime`      | `#caf300` | Cor de destaque. Use pouco          |
| `on-primary`        | `#121416` | Texto sobre fundo `primary-lime`    |
| `on-surface`        | `#e8eaed` | Texto principal                     |
| `on-surface-muted`  | `#9aa0a6` | Texto secundário, labels, metadados |

**Regra "sem bordas":** separe o conteúdo pela cor de fundo. Não use bordas de 1px para dividir seções.

### Tipografia

- **Display e títulos:** Space Grotesk (`font-display`)
- **Corpo e labels:** Inter (`font-body`)

Escala de tamanhos: `xs` · `sm` · `base` · `h6`→`h1` · `display-sm` · `display-md` · `display-lg` (3.5rem)

### Componentes

**Button** - três variantes:

- `primary` - fundo `primary-lime`, texto escuro
- `secondary` - ghost com contorno suave em lime (20% opacidade)
- `tertiary` - texto puro, sublinhado apenas no hover

**Input** - fundo `surface-lowest`, sem borda; focus acende um glow lime (inset box-shadow) em vez de trocar cor de borda.

**Utilitários CSS** (em `globals.css`):

- `.glass` - glassmorphism: `bg` 60% opacidade + `backdrop-blur: 20px`
- `.ghost-border` / `.ghost-border-hover` - contorno lime para botões secundários
- `.ambient-glow` - halo verde suave para elementos flutuantes
- `.input-focus` - glow de foco no input

## Como contribuir

O [guia de contribuição](https://github.com/caramelotech/.github/blob/main/.github/CONTRIBUTING.md) da Caramelo Tech mostra o caminho do fork ao pull request. O que o produto deve fazer está em [specs/spec_v0.1.md](specs/spec_v0.1.md).

## Licença

[GPL v3](LICENSE)

Um projeto [Caramelo Tech](https://caramelotech.com.br).
