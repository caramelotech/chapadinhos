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
│   ├── app/               - Páginas (Next.js App Router), estilos e tokens
│   │   ├── (public)/      - Início, login e cadastro
│   │   └── (app)/         - Telas de quem entrou, com menu e barra inferior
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

O Chapadinhos é da família de projetos da Caramelo Tech: base neutra, IBM Plex e a cor **Telha** como destaque. As regras de uso estão no [manual de marca](https://github.com/caramelotech/.github/tree/main/brand), seção "Família de projetos". O tema claro ou escuro acompanha o sistema, até a pessoa trocar no botão de sol ou lua. A escolha fica salva no navegador.

### Onde ficam os tokens

| Arquivo                   | O que tem                                                                              |
| ------------------------- | -------------------------------------------------------------------------------------- |
| `src/app/tokens.css`      | Tokens da marca (`--ct-*`). Cópia do manual, não edite aqui                            |
| `src/app/familia.css`     | Base neutra e destaque de cada projeto. Cópia do manual, não edite aqui                |
| `src/app/globals.css`     | Tokens da interface (`--ui-*`), derivados dos da marca, e as classes de componente     |
| `tailwind.config.ts`      | Nomes usados nas telas. Cores, tamanhos e cantos fora dessa lista não existem          |

O `data-projeto="chapadinhos"` no `<html>` liga a cor Telha.

### Logo

O símbolo é uma chapada, o morro de topo reto, em três alturas como um pódio. O desenho fica em `src/components/LogoMark.tsx`. A versão para tamanhos pequenos, com vãos mais largos, fica em `src/app/icon.svg`. Os arquivos para divulgação e as regras de uso estão em [brand/](brand/README.md).

### Cores

| Classe           | Token                   | Uso                                              |
| ---------------- | ----------------------- | ------------------------------------------------ |
| `bg`             | `--ct-fundo`            | Fundo da página e dos campos                     |
| `surface`        | `--ct-superficie`       | Cartões, modal e barra inferior                  |
| `surface-hover`  | `--ui-superficie-hover` | Hover de itens neutros                           |
| `ink`, `muted`   | `--ct-texto`, `--ct-texto-suave` | Texto principal e de apoio              |
| `line`, `field`  | `--ct-linha`, `--ct-borda-campo` | Divisória e borda de cartão, borda de campo |
| `accent`         | `--ct-acao`             | Pinta área: botão principal e dia concluído      |
| `accent-hover`   | `--ui-acao-hover`       | Hover do botão principal                         |
| `on-accent`      | `--ct-sobre-acao`       | Texto sobre `accent`                             |
| `accent-soft`    | `--ct-destaque-suave`   | Fundo de etiqueta e de item selecionado          |
| `link`           | `--ct-link`             | Texto, ícone e contorno de foco na cor do projeto |
| `danger`, `danger-soft` | `--ct-erro`, `--ui-erro-suave` | Erro, sempre com texto             |

### Tipografia, cantos e classes

- **Tamanhos:** `xs`, `sm`, `base`, `lg`, `title-sm`, `title` e `title-lg`
- **Cantos:** `rounded-sm` em etiquetas, `rounded-md` em botões e campos, `rounded-lg` em cartões
- **Classes prontas:** `btn` com `btn-primary` ou `btn-outline`, `btn-icon`, `link`, `card`, `tag`, `tag-accent` e `field`
- **Ícones:** [Lucide](https://lucide.dev). Emoji aparece só nas reações do feed

Use um `btn-primary` por tela. As outras ações usam `btn-outline`.

## Como contribuir

O [guia de contribuição](https://github.com/caramelotech/.github/blob/main/.github/CONTRIBUTING.md) da Caramelo Tech mostra o caminho do fork ao pull request. O que o produto deve fazer está em [specs/spec_v0.1.md](specs/spec_v0.1.md).

## Licença

[GPL v3](LICENSE)

Um projeto [Caramelo Tech](https://caramelotech.com.br).
