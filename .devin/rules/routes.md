---
description: TanStack Router conventions
trigger: glob
globs: "src/routes/**"
---

- Never edit `src/routeTree.gen.ts`; the router plugin regenerates it
- `(app)` holds authenticated routes, grouped by role layout (`_admin`, `_parents`, `_kids`); `(auth)` holds public routes
- Use `context.auth` in `beforeLoad` for guards and `context.queryClient` in loaders for prefetching
- Prefer `.lazy.tsx` for route components that don't need a loader
- Keep page filters that should survive a refresh in `validateSearch` (zod, `.optional().catch(undefined)`); link with `search={(prev) => ({ ...prev, key })}` so other filters are kept (see `parents.ledger.tsx`)
- When you rename a route, keep the old path as a redirect route (`beforeLoad` throws `redirect` and passes `search` through) so existing links keep working (see `parents.approvals.tsx`)
- `CustomLink` (`@/common/ui/navigation/custom-link`) loses typed `params`; pass a built path string, e.g. ``to={`/parents/tasks/${sequenceNumber}`}``
