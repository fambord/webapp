---
description: Shared UI component conventions
trigger: glob
globs: "src/common/ui/**"
---

- Components are organized by category (actions, data, display, feedback, fields, media, navigation, overlay, surfaces, typography)
- Build on Shadcn/UI wrappers; never import raw Radix primitives elsewhere in the app
- Don't install new UI libraries without discussing first
- Style with Tailwind only; merge classNames with `cn()` from `@/common/utils/classNames`
- Icons from `lucide-react`
