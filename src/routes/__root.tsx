import { NotFoundPage } from "@/common/error/NotFoundPage";
import { AppFooter } from "@/common/layout/AppFooter";
import { useTheme } from "@/common/theme/useTheme";
import { Toaster } from "@/common/ui/feedback/sonner";
import { AuthContext } from "@/features/auth/AuthContext";
import { QueryClient } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  ErrorComponent,
  Outlet,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import "../globals.css";

interface AppRouterContext {
  auth: AuthContext;
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<AppRouterContext>()({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
  errorComponent: ErrorComponent,
});

function RootLayout() {
  const { theme } = useTheme();
  return (
    <>
      <div className="flex min-h-svh flex-col">
        <div className="flex flex-1 flex-col">
          <Outlet />
        </div>
        <AppFooter />
      </div>
      <TanStackRouterDevtools position="bottom-right" />
      <Toaster
        closeButton
        position="top-center"
        richColors
        theme={theme}
        toastOptions={{}}
      />
    </>
  );
}
