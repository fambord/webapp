import { cn } from "@/common/utils/classNames";
import { Link, useLocation } from "@tanstack/react-router";

export interface HashNavItem {
  id: string;
  label: string;
}

const useActiveHash = () =>
  useLocation({ select: (location) => location.hash });

export const HashNav = ({ items }: { items: HashNavItem[] }) => {
  const activeHash = useActiveHash();

  return (
    <ul className="flex flex-row flex-wrap gap-x-4 pb-2">
      {items.map((item) => (
        <li key={item.id}>
          <Link
            to="."
            hash={item.id}
            className={cn(
              "hover:text-highlight transition-colors",
              activeHash === item.id &&
                "font-bold text-highlight underline underline-offset-4",
            )}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

interface HashSectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export const HashSection = ({ id, title, children }: HashSectionProps) => {
  const isActive = useActiveHash() === id;

  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-4 rounded-md border-l-4 border-transparent py-2 pl-3",
        "transition-colors",
        isActive && "border-highlight bg-highlight/10",
      )}
    >
      <h1
        className={cn(
          "mb-1 text-lg font-semibold",
          isActive && "font-bold text-highlight",
        )}
      >
        {title}
      </h1>
      {children}
    </section>
  );
};
