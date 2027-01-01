import { PageContainer } from "@/common/layout/PageContainer";
import { AppSettingsCard } from "@/features/settings/components/AppSettingsCard";
import { GeneralSettingsCard } from "@/features/settings/components/GeneralSettingsCard";
import { KidManagementCard } from "@/features/settings/components/KidManagementCard";
import { NotificationSettingsCard } from "@/features/settings/components/NotificationSettingsCard";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

export const Route = createFileRoute("/(app)/_parents/parents/settings")({
  validateSearch: z.object({
    kid: z.string().optional().catch(undefined),
  }),
  component: FamilySettingsPage,
});

function FamilySettingsPage() {
  const { kid } = Route.useSearch();
  return (
    <PageContainer title="Settings" description="Manage your family settings.">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <KidManagementCard expandedKidId={kid} />
        <AppSettingsCard />
        <NotificationSettingsCard />
        <GeneralSettingsCard />
      </div>
    </PageContainer>
  );
}
