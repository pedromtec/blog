# Pedro Soares

Personal technical blog. Public site: TanStack Start. Design system: `@blog/ui`. Content: `@blog/content`.

## Requirements

- Node.js 26
- pnpm 10

## Scripts

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm test
pnpm --filter @blog/web dev
pnpm --filter @blog/web build
pnpm --filter @blog/web verify-prerender
```

## Workspace

- `apps/web` — TanStack Start app (prerendered)
- `packages/ui` — design system (tokens, primitives, Storybook)
- `packages/content` — post catalog (`listPublishedPosts`, `getPost`, …)
- `content/posts` — MDX source files
