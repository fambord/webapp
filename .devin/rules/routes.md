---
description: TanStack Router conventions
trigger: glob
globs: "src/routes/**"
---

- Never edit `src/routeTree.gen.ts`; the router plugin regenerates it
- `(app)` holds authenticated routes, grouped by role layout (`_admin`, `_parents`, `_kids`); `(auth)` holds public routes
- Use `context.auth` in `beforeLoad` for guards and `context.queryClient` in loaders for prefetching
- Prefer `.lazy.tsx` for route components that don't need a loader
