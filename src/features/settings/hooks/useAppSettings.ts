import { settingsApi } from "@/features/settings/api/settingsApi";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useAppSettings = () => {
  const query = useQuery({
    queryKey: ["app-settings"],
    queryFn: settingsApi.getSettings,
  });

  return {
    ...query,
    settings: query.data,
  };
};

export const useUpdateAppSettings = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: settingsApi.updateSettings,
    onSuccess: (settings) => {
      queryClient.setQueryData(["app-settings"], settings);
    },
  });
};
