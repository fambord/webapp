import { apiClient } from "@/api/apiClient";
import { API_ENDPOINTS } from "@/api/apiEndpoints";
import { CashoutResponse } from "@/features/allowance/types";

export const allowanceApi = {
  cashoutKid: (userId: string) =>
    apiClient.post<CashoutResponse>(
      API_ENDPOINTS.ALLOWANCE.CASHOUT_USER(userId),
    ),
};
