import { ManageUserSheet } from "@/features/user/components/ManageUserSheet";
import { UserSheetContext } from "@/features/user/UserSheetContext";
import React from "react";

export const UserSheetProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [open, setOpen] = React.useState(false);
  const [tab, setTab] = React.useState("profile");

  const openUserSheet = React.useCallback((nextTab = "profile") => {
    setTab(nextTab);
    setOpen(true);
  }, []);

  return (
    <UserSheetContext.Provider
      value={{ open, tab, setOpen, setTab, openUserSheet }}
    >
      {children}
      <ManageUserSheet />
    </UserSheetContext.Provider>
  );
};
