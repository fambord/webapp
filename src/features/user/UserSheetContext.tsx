import React from "react";

export interface UserSheetContext {
  open: boolean;
  tab: string;
  setOpen: (open: boolean) => void;
  setTab: (tab: string) => void;
  openUserSheet: (tab?: string) => void;
}

export const UserSheetContext = React.createContext<UserSheetContext | null>(
  null,
);
