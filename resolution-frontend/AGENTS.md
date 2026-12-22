# Resolution Frontend

Static archive of the Resolution event: the landing page, the clubs page, and the published curriculum.

## Commands

- `bun run dev` - start the dev server
- `bun run build` - prerender everything with adapter-static into `build/`
- `bun run check` - TypeScript/Svelte type checking
- `bun run lint`, `bun run format`, `bun run knip` - oxlint, oxfmt, dead code

## Architecture

- **Framework**: SvelteKit 3 with Svelte 5, TypeScript, adapter-static, served by nginx (`nginx.conf`) on Orchard
- **Content**: `src/lib/content/curriculum.json` (published weeks) and `recap.json` (counts only), rendered by `src/lib/curriculum.ts`
- **Routes**: `/`, `/clubs`, `/pathway`, `/pathway/<id>/week/<n>`

## Code Style

- Use bun, never npm
- Keep the archive free of personal data
- No box-shadows or gradients in CSS unless explicitly requested
