import { ErrorCard } from "@/common/error/ErrorCard";
import { Button } from "@/common/ui/actions/button";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/common/ui/data/item";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/common/ui/display/empty";
import { Spinner } from "@/common/ui/feedback/spinner";
import { timeAgo } from "@/common/utils/timeAgo";
import { useAlerts } from "@/features/notifications/hooks/useAlerts";
import { UserAvatar } from "@/features/user/components/UserAvatar";
import { useUserSheet } from "@/features/user/hooks/useUserSheet";
import { useNavigate } from "@tanstack/react-router";
import { BellOffIcon } from "lucide-react";

export const AlertsList = () => {
  const { alerts, isLoading, error } = useAlerts();
  const { setOpen } = useUserSheet();
  const navigate = useNavigate();

  const goTo = (href: string) => {
    setOpen(false);
    navigate({ to: href });
  };

  if (isLoading) return <Spinner />;
  if (error) return <ErrorCard message="Error getting alerts." />;

  if (alerts.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <BellOffIcon />
          </EmptyMedia>
          <EmptyTitle>No new alerts</EmptyTitle>
          <EmptyDescription>You're all caught up.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className="flex flex-col gap-2 px-4">
      <ItemGroup className="gap-2">
        {alerts.map((alert) => (
          <Item key={alert.id} asChild size="sm" variant="outline">
            <button
              type="button"
              className="w-full cursor-pointer text-left hover:bg-accent/50"
              onClick={() => goTo(alert.href)}
            >
              <ItemMedia>
                <UserAvatar url={alert.avatarUrl} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{alert.title}</ItemTitle>
                <ItemDescription>
                  {alert.description} · {timeAgo(alert.createdAt)}
                </ItemDescription>
              </ItemContent>
            </button>
          </Item>
        ))}
      </ItemGroup>
      <Button variant="link" onClick={() => goTo("/parents/approvals")}>
        View all approvals
      </Button>
    </div>
  );
};
