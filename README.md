# Fambord - Frontend

A client-side React application for Fambord, backed by the [Fambord API](../backend/README.md).

## Stack

- [React 19](https://react.dev) - Client framework
- [Vite 8](https://vite.dev) - Dev server and build
- [TypeScript](https://www.typescriptlang.org) - Strict mode
- [TanStack Router](https://tanstack.com/router/latest/docs/framework/react/overview) - File-based, type-safe routing
- [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/overview) - Server state
- [TanStack Table](https://tanstack.com/table/latest) - Data tables
- [Axios](https://axios-http.com) - HTTP client (wrapped in `src/api/apiClient.ts`)
- [TailwindCSS 4](https://tailwindcss.com) + [PostCSS](https://postcss.org) - Styling
- [Shadcn/UI](https://ui.shadcn.com/docs) - Base UI components (Radix primitives)
- [Lucide](https://lucide.dev/icons/) - Icons
- [Sonner](https://sonner.emilkowal.ski) - Toast notifications
- [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev) - Forms and validation
- [ESLint](https://eslint.org) - Code quality
- [Prettier](https://prettier.io) - Code style is defined in `.prettierrc`

## Prerequisites

- Node.js 24 (see `.nvmrc`)
- The backend running locally (see the [backend README](../backend/README.md))

## Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your env file:

   ```bash
   cp .env.example .env
   ```

   | Variable | Description |
   | --- | --- |
   | `VITE_API_URL` | Backend base URL, including the version (default `http://localhost:3000/v1`) |
   | `VITE_UI_VERSION` | Version label shown in the UI. Set automatically in CI and deploy |

   > `VITE_*` values are bundled into the client JavaScript. Never put secrets in them.

## Local Development

```bash
npm run dev       # Vite dev server on http://localhost:5173, also exposed on your LAN (--host)
npm run preview   # serve the production build from dist/
```

The TanStack Router plugin regenerates `src/routeTree.gen.ts` automatically. Don't edit it by hand.

If the dev server is running while you commit, stage whole files (`git add -A`). With a partially staged route file, the plugin rewrites files while the pre-commit hook runs, and the hook fails with `Failed to restore unstaged changes`.

## Checks

There are no unit tests yet. Run these before opening a PR (CI runs the same checks):

```bash
npm run lint           # ESLint, zero warnings allowed
npm run format:check   # Prettier; fix with npm run format
npm run build          # type-checks with tsc, then builds with Vite
```

## Project Structure

```
src/
├── api/        # apiClient and apiEndpoints (all endpoint URLs)
├── common/
│   ├── ui/         # Shadcn/UI components by category
│   ├── datatable/  # Shared TanStack Table building blocks
│   ├── examples/   # Usage demos for every UI category
│   └── hooks/, layout/, theme/, error/, utils/
├── features/   # Feature modules: api/, components/, hooks/, datatable/, types.ts
└── routes/
    ├── (app)/   # Authenticated routes, role layouts _admin, _parents, _kids
    ├── (auth)/  # Login and profile
    └── __root.tsx
```

## Branching & CI

- Feature branches → `development` → `r2d2`
- CI (`.github/workflows/ci.yml`) runs on PRs to `development` and `r2d2`. It runs lint, a Prettier format check, `tsc --noEmit` and a production build.

## Deploy (r2d2)

Merging into `r2d2` triggers `.github/workflows/deploy-r2d2.yml` on the self-hosted runner (GitHub environment `r2d2`):

1. Runs `npm ci`
2. Sets `VITE_UI_VERSION` to `<package.json version>-<short commit sha>`
3. Runs `npm run build` with `VITE_API_URL` from the environment
4. Rsyncs `dist/` to `/var/www/fambord/` (using `--delete`)

Only one deploy runs at a time, and the job times out after 15 minutes.

### Required configuration (environment `r2d2`)

- `VITE_API_URL`: an environment **variable**, not a secret, because it ends up in the public bundle. Example: `https://<r2d2-host>/v1`

### One-time server setup

> Starting point based on the deploy workflow. Verify it against the actual r2d2 configuration.

1. Register a [self-hosted GitHub Actions runner](https://docs.github.com/en/actions/hosting-your-own-runners) for this repo on r2d2, and install it as a service.
2. Install Node.js 24 and `rsync`.
3. Create the web root and give the runner user write access:

   ```bash
   sudo mkdir -p /var/www/fambord
   sudo chown <runner-user> /var/www/fambord
   ```

4. Serve the directory with a web server, using SPA fallback so client-side routes work. Example nginx site:

   ```nginx
   server {
     listen 80;
     server_name <r2d2-host>;
     root /var/www/fambord;
     index index.html;

     location / {
       try_files $uri $uri/ /index.html;
     }
   }
   ```

To roll back, revert the commit on `r2d2` and push. That triggers a fresh build and deploy.

## AI Agents

Project rules for AI coding agents are in `AGENTS.md`, and reusable skills and scoped rules are in `.devin/`.
