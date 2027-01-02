import { allowanceApi } from "@/features/allowance/api/allowanceApi";
import { useQuery } from "@tanstack/react-query";

export const useAllowanceLedgerQuery = () => {
  const {
    data: ledger,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["allowance-ledger"],
    queryFn: () => allowanceApi.getLedger(),
  });

  return { ledger, isLoading, error };
};
