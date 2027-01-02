import { Button } from "@/common/ui/actions/button";
import { ActionModal } from "@/common/ui/overlay/ActionModal";
import { useLogout } from "@/features/auth/hooks/useLogout";

export const LogoutButton = () => {
  const logoutModalProps = useLogout();

  return (
    <ActionModal trigger={<Button>Logout</Button>} {...logoutModalProps} />
  );
};
