import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTask } from "../../../services/taskService";
import type { BoardTask } from "../types";

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTask,

    onSuccess: (newTask) => {
      queryClient.setQueryData<BoardTask[]>(
        ["tasks"],
        (tasks) => [...(tasks ?? []), newTask],
      );
    },
  });
}