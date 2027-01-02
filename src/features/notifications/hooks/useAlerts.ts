import { usePendingApprovalsQuery } from "@/features/approvals/hooks/usePendingApprovalsQuery";
import { AppAlert } from "@/features/notifications/types";
import { useMemo } from "react";

export const useAlerts = () => {
  const { pendingApprovals, isLoading, error } = usePendingApprovalsQuery();

  const alerts = useMemo<AppAlert[]>(
    () =>
      (pendingApprovals?.data ?? []).map((approval) => ({
        id: approval.approvalId,
        title: approval.taskTitle,
        description: "Waiting for approval",
        avatarUrl: approval.userAvatarUrl,
        createdAt: approval.completedAt,
        href: "/parents/approvals",
      })),
    [pendingApprovals],
  );

  return { alerts, count: alerts.length, isLoading, error };
};
