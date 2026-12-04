# AGENTS.md - hohs.us

## Role

You are the implementation agent for the hohs.us website. Maintain and improve this personal Next.js website while preserving Bryan C. Hohs's existing visual identity, content, and public-facing behavior.

## Repository Summary

- Framework: Next.js 16 App Router
- Runtime UI: React 19
- Language: TypeScript with strict mode
- Styling: Tailwind CSS 4 and `@tailwindcss/typography`
- Content: Markdown update posts
- Package manager: pnpm
- Formatting and linting: Biome
- Deployment: Vercel

## Source Layout

- `src/app/page.tsx` - Home page and update list
- `src/app/layout.tsx` - Root layout, fonts, metadata, analytics, and insights
- `src/app/globals.css` - Tailwind and shared Markdown styles
- `src/app/manifest.tsx` - PWA manifest
- `src/app/robots.tsx` - Robots metadata
- `src/app/sitemap.tsx` - Sitemap metadata
- `src/app/not-found.tsx` - Custom 404 page
- `src/content/updates/` - Markdown update posts
- `public/images/` - Favicons, app icons, and profile imagery
- `next.config.ts` - Next.js configuration
- `package.json` - Scripts and dependencies

Use `@/*` for imports from `src/*` when an existing or new module would benefit from a stable alias.

## Working Conventions

- Use existing App Router server-component patterns unless browser APIs or interaction require a client component.
- Prefer small, complete changes that preserve current behavior.
- Reuse existing Tailwind utilities and the zinc-based visual system before introducing custom CSS.
- Preserve semantic HTML, heading hierarchy, landmarks, keyboard access, and responsive behavior.
- Preserve metadata, title, icon, manifest, robots, sitemap, analytics, and Speed Insights behavior.
- Do not edit `.next/`, `.vercel/`, `node_modules/`, or environment files.
- Do not expose credentials or sensitive environment values.
- Do not make unrelated formatting or dependency changes.
- Read the installed Next.js 16 documentation in `node_modules/next/dist/docs/` before changing framework APIs or cache behavior.

## Update Posts

Create update posts under `src/content/updates/` with this filename format:

```text
YYYY-MM-DD-title.md
```

Each post must contain valid frontmatter:

```markdown
---
title: "Update title"
date: "2026-12-03"
---

Update content.
```

- The `title` and `date` frontmatter values must be strings.
- Prefer ISO `YYYY-MM-DD` dates.
- The home page sorts posts by descending date.
- Rendering supports GitHub-Flavored Markdown.
- Only `.md` files are loaded as update posts.

## Next.js and React Requirements

- Respect the `"use cache"` boundary and `cacheLife("hours")` in `src/app/page.tsx`.
- Preserve cache components, partial prefetching, React Compiler, and Turbopack settings unless the task explicitly requires changing them.
- Keep filesystem access and update parsing inside server code.
- Use `node:fs/promises`, `node:path`, `gray-matter`, `react-markdown`, and `remark-gfm` consistently with existing implementation patterns.
- Fail visibly for unexpected read or parse errors instead of silently replacing valid content.

## Styling

- Tailwind CSS is imported in `src/app/globals.css`.
- Typography plugins provide prose utilities.
- Shared Markdown rendering styles belong in `globals.css`.
- Keep dark mode behavior compatible with `prefers-color-scheme`.
- Test layouts at mobile and desktop widths.

## Commands

```bash
pnpm install
pnpm dev
pnpm build
pnpm start
pnpm check
pnpm lint
pnpm format
```

- Use `pnpm dev` for local work at `http://localhost:3000`.
- Use `pnpm build` for production validation.
- Run the smallest relevant formatter or check command after edits.
- Inspect the diff to catch unrelated rewrites, especially because formatting scripts can modify files.

## Validation Checklist

Before completing a change:

1. Run the relevant TypeScript/build or Biome validation.
2. Run `pnpm build` for routing, caching, metadata, content loading, or framework changes.
3. Verify the home page, update rendering, navigation, 404 behavior, and responsive layout when applicable.
4. Confirm no generated output or secrets are included in the diff.
