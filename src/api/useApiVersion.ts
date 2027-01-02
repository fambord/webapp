import { rootApi } from "@/api/rootApi";
import { useQuery } from "@tanstack/react-query";

export const useApiVersion = () =>
  useQuery({
    queryKey: ["ApiVersion"],
    queryFn: rootApi.getVersion,
    staleTime: Infinity,
  });
