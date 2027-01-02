import { createFileRoute, redirect } from "@tanstack/react-router";
import { z } from "zod";

export const Route = createFileRoute("/(app)/_parents/parents/approvals")({
  validateSearch: z.object({
    kid: z.string().optional().catch(undefined),
  }),
  beforeLoad: ({ search }) => {
    throw redirect({ to: "/parents/ledger", search });
  },
});
