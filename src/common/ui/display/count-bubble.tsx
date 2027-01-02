import { cn } from "@/common/utils/classNames";
import { cva, type VariantProps } from "class-variance-authority";

const countBubbleVariants = cva(
  "pointer-events-none absolute flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] leading-none font-semibold text-white ring-2 ring-background",
  {
    variants: {
      variant: {
        alert: "bg-destructive",
        message: "bg-blue-600",
      },
      position: {
        "top-left": "-top-1 -left-1",
        "top-right": "-top-1 -right-1",
      },
    },
    defaultVariants: {
      variant: "alert",
      position: "top-right",
    },
  },
);

function CountBubble({
  count,
  variant,
  position,
  className,
}: VariantProps<typeof countBubbleVariants> & {
  count: number;
  className?: string;
}) {
  if (count <= 0) return null;

  return (
    <span
      aria-hidden
      data-slot="count-bubble"
      className={cn(countBubbleVariants({ variant, position, className }))}
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}

export { CountBubble };
