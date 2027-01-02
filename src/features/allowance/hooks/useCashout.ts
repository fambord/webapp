import { allowanceApi } from "@/features/allowance/api/allowanceApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useCashout = () => {
  const queryClient = useQueryClient();

  const {
    mutate: cashoutMutation,
    mutateAsync: cashoutAsync,
    isPending: isCashingOut,
  } = useMutation({
    mutationFn: allowanceApi.cashoutKid,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      queryClient.invalidateQueries({ queryKey: ["allowance-ledger"] });
      queryClient.invalidateQueries({ queryKey: ["kidIds"] });
    },
  });

  return { cashoutMutation, cashoutAsync, isCashingOut };
};
