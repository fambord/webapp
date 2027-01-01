import { Button } from "@/common/ui/actions/button";
import { Accordion } from "@/common/ui/surfaces/accordion";
import { InfoCard } from "@/common/ui/surfaces/InfoCard";
import { useKidManager } from "@/features/parents/hooks/useKidManager";
import { PlusIcon, UsersIcon } from "lucide-react";
import { useState } from "react";
import { AddKidModal } from "./AddKidModal";
import { KidAccordionRow } from "./KidAccordianRow";

export const KidManagementCard = ({
  expandedKidId,
}: {
  expandedKidId?: string;
}) => {
  const { kidProfiles, isLoadingIds } = useKidManager();
  const [addKidOpen, setAddKidOpen] = useState(false);

  return (
    <InfoCard
      title="Kids"
      description="Manage kid profile information."
      icon={<UsersIcon />}
      loading={isLoadingIds}
      footer={
        <Button
          variant="primary"
          size="sm"
          className="w-full gap-1.5"
          onClick={() => setAddKidOpen(true)}
        >
          <PlusIcon className="h-4 w-4" />
          Add Kid
        </Button>
      }
    >
      {kidProfiles && kidProfiles.length > 0 ? (
        <Accordion
          type="multiple"
          className="w-full"
          defaultValue={expandedKidId ? [expandedKidId] : undefined}
        >
          {kidProfiles.map((kid) => (
            <KidAccordionRow
              key={kid.profile.userId}
              profile={kid.profile}
              username={kid.username}
            />
          ))}
        </Accordion>
      ) : (
        <p className="text-muted-foreground text-sm py-4 text-center">
          No kids added yet.
        </p>
      )}
      <AddKidModal modalOpen={addKidOpen} onModalOpenChange={setAddKidOpen} />
    </InfoCard>
  );
};
