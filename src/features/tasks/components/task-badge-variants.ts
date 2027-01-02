import { cva } from "class-variance-authority";

export const badgeShellVariants = cva(
  "relative flex items-center justify-center shrink-0 overflow-hidden rounded-full bg-highlight/60 border-2 border-highlight/80",
  {
    variants: {
      size: {
        xs: "size-8",
        sm: "size-11",
        md: "size-14",
        lg: "size-20",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export const optionTileClassName =
  "group h-auto flex-none flex-col gap-1.5 rounded-lg border-2 border-transparent px-1 py-2 first:rounded-lg last:rounded-lg hover:bg-muted data-[state=on]:border-highlight data-[state=on]:bg-highlight/10 data-[state=on]:text-foreground [&_svg]:size-5";

export const badgeIconVariants = cva("text-highlight-foreground", {
  variants: {
    size: {
      xs: "size-5",
      sm: "size-7",
      md: "size-9",
      lg: "size-14",
    },
  },
  defaultVariants: {
    size: "md",
  },
});
