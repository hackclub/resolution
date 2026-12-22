# resolution.hackclub.com

Choose your challenge and ship every week. Earn prizes each week, and a giant prize if you stay until the end!!

## Development

This project uses [Bun](https://bun.sh/) and needs a Postgres database.

```sh
git clone https://github.com/hackclub/resolution
cd resolution/resolution-frontend
cp .env.example .env   # fill in DATABASE_URL and the Hack Club Auth app
bun install
bun run db:migrate
bun run dev
```

Before opening a PR, run the same checks as CI:

```sh
bun run lint
bun run format:check
bun run knip
bun run check
bun run test
bun run build
```

Schema changes go in `src/lib/server/db/schema.ts`; generate a migration with `bun run db:generate` and commit the new file in `drizzle/`.

## Deployment

Production runs on [Orchard](https://orchard.infra.hackclub.com) (org `ysws`, project `resolution`) from the `Dockerfile` in this directory, and every push to `main` redeploys it. The image builds with `dhi.io/bun:1-dev` and runs on `dhi.io/bun:1` as a nonroot user. On boot, `start.ts` applies pending Drizzle migrations and then starts the SvelteKit server on port 3000. `/up` is the health check.

The Postgres database lives in the same Orchard project. Builds get no environment variables, so anything the app needs is read at runtime from the deployment's env (see `.env.example`). Set `ORIGIN` to the public URL so form actions pass the CSRF check behind the proxy.
