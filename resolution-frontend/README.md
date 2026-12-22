# resolution.hackclub.com

Resolution was an 8-week Hack Club challenge: pick a pathway, ship every week, earn prizes. It has wrapped up, and this site is now a static archive of the landing page and every published workshop.

## Development

This project uses [Bun](https://bun.sh/) and needs no database or environment variables.

```sh
git clone https://github.com/hackclub/resolution
cd resolution/resolution-frontend
bun install
bun run dev
```

The workshops live in `src/lib/content/curriculum.json`, exported from the event's database. Each week page renders that markdown at build time and sanitizes the HTML before it is written out. `src/lib/content/recap.json` holds the counts shown in the wrap-up note.

Before opening a PR, run the same checks as CI:

```sh
bun run lint
bun run format:check
bun run knip
bun run check
bun run build
```

## Deployment

Production runs on [Orchard](https://orchard.infra.hackclub.com) (org `ysws`, project `resolution`) from the `Dockerfile` in this directory, and every push to `main` redeploys it. SvelteKit's adapter-static prerenders every page with `dhi.io/bun:1-dev`, and `dhi.io/nginx:1` serves the result on port 8080 using `nginx.conf`. `/up` is the health check, and the old app routes (`/app`, `/api`, `/ref`, `/auth`, `/rsvp`) redirect to `/`.
