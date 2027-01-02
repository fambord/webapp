import { AppHeader } from "@/common/layout/AppHeader";
import {
  PageContainer,
  type PageContainerProps,
} from "@/common/layout/PageContainer";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { LandingHeader } from "@/features/landing/components/LandingHeader";

export const LandingLayout = (props: PageContainerProps) => {
  const { isAuthenticated } = useAuth();
  return (
    <>
      {isAuthenticated ? <AppHeader /> : <LandingHeader />}
      <PageContainer {...props} />
    </>
  );
};
