---
name: new-feature
description: Scaffold a new frontend feature module with API, hooks, types, components, and route
argument-hint: "[feature-name]"
---

# New Feature Module

Create a new feature named after the argument. Look at an existing feature in `src/features/` first and follow its patterns.

## 1. Directory structure

```
src/features/[feature]/
├── api/
│   └── [feature]Api.ts
├── components/
├── hooks/
│   ├── use[Feature]Query.ts
│   └── use[Feature]Mutations.ts
└── types.ts
```

## 2. Types (`types.ts`)

- All interfaces and enums for the feature, matching the backend DTOs/entities
- Import shared types from other features if needed
- No `any`

## 3. API endpoints

- Add endpoints to `src/api/apiEndpoints.ts` under a new key
- Static strings for collection endpoints, functions for parameterized endpoints

## 4. API layer (`api/[feature]Api.ts`)

```typescript
import { apiClient } from "@/api/apiClient";
import { API_ENDPOINTS } from "@/api/apiEndpoints";

export const featureApi = {
  getAll: () => apiClient.get<ResponseType>(API_ENDPOINTS.FEATURE.GET_ALL),
  getOne: (id: string) => apiClient.get<Type>(API_ENDPOINTS.FEATURE.GET_ONE(id)),
  create: (data: Partial<Type>) => apiClient.post<Type>(API_ENDPOINTS.FEATURE.CREATE, data),
  update: (id: string, data: Partial<Type>) => apiClient.patch<Type>(API_ENDPOINTS.FEATURE.UPDATE(id), data),
  delete: (id: string) => apiClient.delete<void>(API_ENDPOINTS.FEATURE.DELETE(id)),
};
```

## 5. Query hook (`hooks/use[Feature]Query.ts`)

```typescript
import { useQuery } from "@tanstack/react-query";
import { featureApi } from "../api/[feature]Api";

export const useFeatureQuery = () => {
  const { data, isLoading, error } = useQuery<ResponseType>({
    queryKey: ["feature"],
    queryFn: featureApi.getAll,
  });
  return { data, isLoading, error };
};
```

## 6. Mutation hook (`hooks/use[Feature]Mutations.ts`)

```typescript
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { featureApi } from "../api/[feature]Api";

export const useFeatureMutations = () => {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: featureApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["feature"] }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Type> }) =>
      featureApi.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["feature"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: featureApi.delete,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["feature"] }),
  });

  return { createMutation, updateMutation, deleteMutation };
};
```

## 7. Components

- Put them in `components/`
- Shadcn/UI components from `@/common/ui/`
- `cn()` from `@/common/utils/classNames`
- Lucide icons from `lucide-react`; Sonner toasts (`toast.success()`, `toast.error()`)
- Forms: React Hook Form + Zod resolver, schema next to the form
- Modals: `ActionModal` with `onConfirm` returning the mutation promise (`mutateAsync`); for form modals use `onConfirm={() => submitForm(form, onValid)}`. See the Modals section of `AGENTS.md`
- Handle loading and error states

## 8. Route (if needed)

- Create the route file under `src/routes/(app)/` in the right role group (`_admin`, `_parents`, `_kids`)
- The TanStack Router plugin regenerates `routeTree.gen.ts`; never edit it by hand
- Use route loaders with `context.queryClient` to prefetch data

## 9. Verify

```bash
npm run lint
npx tsc --noEmit
npm run build
```
