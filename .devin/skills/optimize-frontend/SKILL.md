---
name: optimize-frontend
description: Audit the frontend for type safety, component quality, data fetching, performance, routing, and accessibility
---

# Frontend Optimization

Audit the Fambord webapp against the project's standards. **Report findings first** as a prioritized list with file paths. Do not change code until the user confirms which items to fix.

## 1. Type Safety
- Run `npx tsc --noEmit`
- `any` types that should be properly typed
- API response types that don't match backend contracts (`../backend/src/modules/*/dto`, `entities`)

## 2. Components
- Consistent use of Shadcn/UI wrappers (no raw Radix)
- Inline styles that should be Tailwind classes
- Conditional classNames not using `cn()`
- Repeated UI that should move into `src/common/ui/`
- `ActionModal` usages that call `mutate()` or close the modal themselves instead of returning the promise from `onConfirm`, form modals not using `submitForm`, and deletes without `confirmVariant="destructive"`

## 3. Data Fetching
- Missing or inconsistent queryKeys
- Mutations not invalidating the correct queries
- Missing error handling or loading states

## 4. Performance
- Unnecessary re-renders
- Code splitting via TanStack Router autoCodeSplitting / `.lazy.tsx` routes
- Oversized component files that should be split
- Expensive components that need `React.memo`

## 5. Routing
- Route guards check `context.auth` correctly
- Loaders prefetch with `context.queryClient`
- Error boundaries and 404 handling

## 6. Accessibility
- Missing aria labels
- Keyboard navigation
- Heading hierarchy
- Color contrast

## Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
```
