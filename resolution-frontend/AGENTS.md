# Resolution Frontend

## Commands
- `bun run dev` - start the dev server
- `bun run build` - production build (adapter-node)
- `bun run check` - TypeScript/Svelte type checking
- `bun run lint`, `bun run format`, `bun run knip` - oxlint, oxfmt, dead code
- `bun run test` - vitest
- `bun run db:generate` - generate a Drizzle migration from the schema
- `bun run db:migrate` - apply migrations (production applies them on boot in `start.ts`)

## Architecture

- **Framework**: SvelteKit 3 with Svelte 5, TypeScript, adapter-node, deployed on Orchard from the Dockerfile
- **Database**: PostgreSQL via Drizzle ORM (`src/lib/server/db/schema.ts`)
- **Auth**: Lucia authentication with Hack Club OAuth (`$lib/server/auth/`)
- **Routes**: `(onboarding)/`, `app/`, `auth/`, `api/` - SvelteKit file-based routing
- **Components**: `$lib/components/`, styles in `$lib/styles/`, types in `$lib/types/`

## Code Style
- Use bun, never npm
- Use camelCase for variables/functions
- Read env with `process.env` on the server; nothing is available at build time
- Server-only code in `$lib/server/` or `+page.server.ts`/`+server.ts`
- Use Zod for validation (`$lib/server/validation.ts`)
- No box-shadows or gradients in CSS unless explicitly requested
