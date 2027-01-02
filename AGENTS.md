# Fambord Frontend

## Stack
- React 19 SPA, Vite 8, TypeScript strict
- TanStack Router (file-based), TanStack Query, TanStack Table
- Shadcn/UI (Radix) components, TailwindCSS 4, Lucide icons, Sonner toasts
- Axios through the `apiClient` wrapper (`src/api/apiClient.ts`)
- Zod + React Hook Form for forms

## Code Style
- `@/` alias for all imports (maps to `src/`)
- Double quotes (including JSX attributes), semicolons, 2-space indent, trailing commas, max line width 80
- Functional components only; arrow functions in features
- Named exports; default export only for `app.tsx` and lazy route pages
- `cn()` from `@/common/utils/classNames` for conditional classNames

## Structure
```
src/
├── api/        # apiClient, apiEndpoints (all endpoint URLs)
├── common/
│   ├── ui/         # Shadcn/UI components by category
│   ├── datatable/  # shared TanStack Table pieces (DataTableCore, headers, cells)
│   ├── examples/   # usage demos for every UI category, check here before building UI
│   └── hooks/, layout/, theme/, error/, utils/
├── features/[feature]/  # api/, components/, hooks/, datatable/, types.ts
└── routes/
    ├── (app)/   # authenticated; role layouts _admin, _parents, _kids
    ├── (auth)/  # login and profile
    └── __root.tsx
```

## State
- Server state: TanStack Query. Auth and theme: React Context. No Redux/Zustand.

## Modals
- Confirm and form modals use `ActionModal` (`@/common/ui/overlay/ActionModal`)
- Return the save promise from `onConfirm` (e.g. `mutation.mutateAsync(...)`); don't call `mutate()` and close the modal yourself. The modal shows the saving state, closes on success, and stays open if `onConfirm` throws or returns `false`
- Form modals: `onConfirm={() => submitForm(form, onValid)}` (`@/common/utils/submitForm`), and the `<form>` `onSubmit` only calls `preventDefault()`
- Deletes use `confirmVariant="destructive"`

## Data Tables
- Build every table on `DataTableCore` (`@/common/datatable/DataTableCore`)
- Row selection: pass `enableRowSelection` (a boolean or a per-row function) and `getRowId`, and read selected rows from the table in the `actions` render prop (see `ApprovalListDatatable`)
- Long tables: `scrollClassName` (e.g. `max-h-96`) caps the height, scrolls the body, and keeps the header sticky
- Rows carry `group/row`, so cells can react to row hover with `group-hover/row:` classes (see `ApprovalApproveCell`)
- Give one column `meta: { className: "w-full" }` to fill the spare width. Other columns shrink to their content. Truncate long text inside the cell (e.g. `max-w-lg truncate` plus a `title`)

## Local Development
- `npm run dev` starts Vite; it needs the backend running at `VITE_API_URL` (default `http://localhost:3000/v1`, see `.env.example` and `../backend`)
- Client env vars need the `VITE_` prefix and are read via `import.meta.env.VITE_*`
- Env vars are bundled into the client: never put secrets in them

## Verification
Run these before you finish a task. They match CI:
```bash
npm run lint
npm run format:check   # fix with: npm run format
npm run build   # runs tsc, then vite build
```
For a faster type-only check: `npm run typecheck`

## Formatting and Pre-commit Hook
- Prettier rules live in `.prettierrc` (double quotes); `.prettierignore` lists excluded paths. Do not override them per file
- `.vscode/settings.json` formats on save with Prettier and fixes ESLint issues
- Husky runs `.husky/pre-commit` on every commit: lint-staged (ESLint fix + Prettier on staged files, see `.lintstagedrc.json`), then `npm run typecheck`
- Never bypass the hook with `--no-verify`; fix the failure instead
- Stage whole files when the dev server is running. lint-staged briefly swaps partially staged files back to their staged version, the router plugin rewrites route files and `routeTree.gen.ts`, and the hook fails with "Failed to restore unstaged changes". Use `git add -A` (or stop `npm run dev`) before committing
- Avoid `git mv` on route files mid-task: it stages the rename with the old contents and leaves the file partially staged

## Git Workflow
- Feature branches → `development` → `r2d2` (test server deploy)
- CI runs on PRs to `development` and `r2d2`; deploy runs when a PR merges into `r2d2`

## Skills
- `/new-feature` — scaffold a feature module (types, API, query/mutation hooks, components, route)
- `/optimize-frontend` — audit type safety, components, data fetching, performance, a11y

## Do NOT
- Add comments or documentation unless asked
- Edit `src/routeTree.gen.ts` (auto-generated)
- Import `@radix-ui/*` outside `src/common/ui/`; import components from `@/common/ui/...`
- Install new UI libraries without discussing first
- Use inline styles; use Tailwind classes
- Build a new table from scratch; reuse `src/common/datatable/`
- Add inline width styles to table columns; set widths with `meta: { className: "w-20" }` on column defs (see `AppColumnMeta` in `src/common/datatable/tableFeatures.ts`)
