import type { Task, User, Sprint } from "../../types";

export type BoardTask = Task & {
  assignee: User;
  sprint: Sprint;
};

export type BoardColumn = {
  id: Task["status"];
  title: string;
  taskIds: number[];
};

// export type TaskPriority = "low" | "medium" | "high";