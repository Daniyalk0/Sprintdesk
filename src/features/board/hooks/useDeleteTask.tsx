import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTask } from "../../../services/taskService";
import type { BoardTask } from "../types";

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTask,

    onSuccess: (_, taskId) => {
      queryClient.setQueryData<BoardTask[]>(
        ["tasks"],
        (tasks) => tasks?.filter((task) => task.id !== taskId) ?? [],
      );
    },
  });
}