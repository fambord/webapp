import { taskApi } from "@/features/tasks/api/taskApi";
import { AssignedUserResponse } from "@/features/tasks/types";
import { useQuery } from "@tanstack/react-query";

const noAssignments: AssignedUserResponse[] = [];

export const useTaskAssignments = (taskId: string) => {
  const {
    data: taskAssignments,
    isLoading,
    isError,
    refetch,
  } = useQuery<AssignedUserResponse[], Error>({
    queryKey: ["task-assignments", taskId],
    queryFn: () => taskApi.getAssignedUsers(taskId),
    enabled: !!taskId,
  });

  return {
    taskAssignments: taskAssignments ?? noAssignments,
    isLoading,
    isError,
    refetch,
  };
};
