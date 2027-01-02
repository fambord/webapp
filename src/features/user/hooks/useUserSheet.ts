import { UserSheetContext } from "@/features/user/UserSheetContext";
import React from "react";

export function useUserSheet() {
  const context = React.useContext(UserSheetContext);
  if (!context) {
    throw new Error("useUserSheet must be used within a UserSheetProvider");
  }
  return context;
}
