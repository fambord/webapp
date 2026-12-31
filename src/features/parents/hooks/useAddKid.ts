import { authApi } from "@/features/auth/api/authApi";
import { RegisterUserRequest } from "@/features/auth/types";
import { UserGroup } from "@/features/user/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useAddKid = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<RegisterUserRequest, "group">) =>
      authApi.register({ ...data, group: UserGroup.KID }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["kidIds"] });
    },
  });
};
