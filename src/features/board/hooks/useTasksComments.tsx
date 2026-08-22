import { useQuery } from "@tanstack/react-query";
import { getComments } from "../../../services/taskService";

export function useTaskComments(taskId: number | null) {
  return useQuery({
    queryKey: ["comments", taskId],
    queryFn: () => getComments(taskId as number),
    enabled: taskId !== null,
  });
}