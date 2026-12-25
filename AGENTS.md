# Agent instructions

The product is Pedro Soares' blog. Learning the stack is also a requirement. Do not replace the agreed technology with a simpler shortcut.

## Agreed stack

- Public app: TanStack Start (React), static prerender, Cloudflare Pages
- Styling: CSS Modules until the plan changes; tokens live in the design system
- Reusable UI: design system package (`packages/ui`) on Radix Primitives (`radix-ui`), styled with CSS Modules; Storybook is the catalog and deploys to GitHub Pages
- UI tests: Vitest + React Testing Library (jsdom)
- Content: `listPublishedPosts` / `getPost` / etc. Routes do not talk to the filesystem or a database
- No `/admin`, auth, Query on public pages, or server functions in the MVP

## Quality gates (CI blocks merge)

Oxlint, `tsc`, Vitest, and Stryker (mutation on the content module and the design system) run on GitHub Actions. A red PR is not "later". New design-system components ship with a story; new content logic ships with a test.

## Accessibility and reading

WCAG 2.2 AA. Post text must stand without the video. Visual identity is original: reading-first typography, one accent, little chrome.

Language: tasks, commits, and code in English. Product UI copy is pt-BR.
