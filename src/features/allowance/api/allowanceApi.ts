import { apiClient } from "@/api/apiClient";
import { API_ENDPOINTS } from "@/api/apiEndpoints";
import {
  AllowanceLedgerResponse,
  CashoutResponse,
} from "@/features/allowance/types";

export const allowanceApi = {
  getLedger: () =>
    apiClient.get<AllowanceLedgerResponse>(API_ENDPOINTS.ALLOWANCE.GET_LEDGER),

  cashoutKid: (userId: string) =>
    apiClient.post<CashoutResponse>(
      API_ENDPOINTS.ALLOWANCE.CASHOUT_USER(userId),
    ),
};
