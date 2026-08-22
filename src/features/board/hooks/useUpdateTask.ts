import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTask } from "../../../services/taskService";
import type { BoardTask } from "../types";

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      updates,
    }: {
      taskId: number;
      updates: Partial<BoardTask>;
    }) => updateTask(taskId, updates),

    onSuccess: (updatedTask) => {
      queryClient.setQueryData<BoardTask[]>(
        ["tasks"],
        (tasks) =>
          tasks?.map((task) =>
            task.id === updatedTask.id ? updatedTask : task,
          ),
      );
    },
  });
}