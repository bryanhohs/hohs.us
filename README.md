# Bryan C. Hohs

Personal website and update blog for Bryan C. Hohs, built with Next.js.

**Website:** [hohs.us](https://hohs.us)

## Development

This project uses pnpm.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site locally.

## Scripts

| Command       | Description                        |
| ------------- | ---------------------------------- |
| `pnpm dev`    | Start the local development server |
| `pnpm build`  | Create a production build          |
| `pnpm start`  | Serve the production build         |
| `pnpm check`  | Check and format files with Biome  |
| `pnpm lint`   | Lint files with Biome              |
| `pnpm format` | Format files with Biome            |

## Updating the Site

Site updates are stored as Markdown files in `src/content/updates`.

Create a file using the format `YYYY-MM-DD-title.md` and add frontmatter:

```markdown
---

title: "Update title"
date: "2026-12-03"
---

Update content goes here.
```

Updates are sorted newest first. GitHub-Flavored Markdown is supported.

## Technology

- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Biome](https://biomejs.dev/)
- [react-markdown](https://github.com/remarkjs/react-markdown)

## License

This project is licensed under the [MIT License](LICENSE.md).
