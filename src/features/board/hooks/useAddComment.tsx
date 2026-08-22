import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addComment } from "../../../services/taskService";
import type { Comment } from "../../../types";

export function useAddComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      message,
    }: {
      taskId: number;
      message: string;
    }) => addComment(taskId, message),

    onSuccess: (comment) => {
      queryClient.setQueryData<Comment[]>(
        ["comments", comment.taskId],
        (comments) => [...(comments ?? []), comment],
      );
    },
  });
}