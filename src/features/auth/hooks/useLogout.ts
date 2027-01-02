import { useAuth } from "@/features/auth/hooks/useAuth";
import { useNavigate, useRouter } from "@tanstack/react-router";
import { useState } from "react";

export const useLogout = () => {
  const [open, setOpen] = useState(false);

  const auth = useAuth();
  const router = useRouter();
  const navigate = useNavigate();

  const confirmLogout = async () => {
    await auth.logout();
    router.invalidate().finally(() => {
      navigate({ to: "/" });
    });
  };

  return {
    title: "Are you sure?",
    description: "This will log you out and end all active sessions.",
    open,
    onOpenChange: setOpen,
    onConfirm: confirmLogout,
  };
};
