import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/common/ui/display/empty";
import { MailsIcon } from "lucide-react";

export const MessagesList = () => (
  <Empty>
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <MailsIcon />
      </EmptyMedia>
      <EmptyTitle>No messages yet</EmptyTitle>
      <EmptyDescription>Family messages are coming soon.</EmptyDescription>
    </EmptyHeader>
  </Empty>
);
