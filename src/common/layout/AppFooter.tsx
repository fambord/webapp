import { useApiVersion } from "@/api/useApiVersion";
import { CustomLink } from "@/common/ui/navigation/custom-link";
import { UI_VERSION } from "@/common/utils/uiVersion";

export const AppFooter = () => {
  const { data, isError } = useApiVersion();
  const apiVersion = isError ? "—" : (data?.version ?? "…");

  return (
    <footer className="bg-accent text-accent-foreground p-2">
      <div className="container mx-auto">
        <div className="flex flex-wrap justify-center text-xs gap-4">
          <CustomLink to="/terms">Terms</CustomLink>
          <CustomLink to="/privacy">Privacy</CustomLink>
          <CustomLink to="/status">Status</CustomLink>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-x-4 py-2">
          <span className="text-sm">
            &copy; {new Date().getFullYear()} All rights reserved.
          </span>
          <span className="font-mono text-xs opacity-80">
            UI {UI_VERSION} · API {apiVersion}
          </span>
        </div>
      </div>
    </footer>
  );
};
