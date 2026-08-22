// import type { MockData } from "../types";
import type { BoardTask } from "../features/board/types";
import type { Comment as TaskComment, MockData } from "../types";
const MOCK_DATA_URL = "/mock-data.json";
const TASK_OVERRIDES_KEY = "sprintdesk_task_overrides";

const DELETED_TASKS_KEY = "sprintdesk_deleted_tasks";
const COMMENT_OVERRIDES_KEY = "sprintdesk_comment_overrides";
const CREATED_TASKS_KEY = "sprintdesk_created_tasks";

function getCommentOverrides(): Record<number, TaskComment[]> {
  const stored = localStorage.getItem(COMMENT_OVERRIDES_KEY);

  if (!stored) {
    return {};
  }

  try {
    return JSON.parse(stored);
  } catch {
    localStorage.removeItem(COMMENT_OVERRIDES_KEY);
    return {};
  }
}

export async function getComments(
  taskId: number,
): Promise<import("../types").Comment[]> {
  const data = await getMockData();
  const overrides = getCommentOverrides();

  const mockComments = data.comments.filter(
    (comment) => comment.taskId === taskId,
  );

  return [
    ...mockComments,
    ...(overrides[taskId] ?? []),
  ];
}

export async function addComment(
  taskId: number,
  message: string,
): Promise<import("../types").Comment> {
  const overrides = getCommentOverrides();

  const comment: TaskComment = {
    id: Date.now(),
    taskId,
    authorId: 1,
    message,
    createdAt: new Date().toISOString(),
  };

  overrides[taskId] = [
    ...(overrides[taskId] ?? []),
    comment,
  ];

  localStorage.setItem(
    COMMENT_OVERRIDES_KEY,
    JSON.stringify(overrides),
  );

  return comment;
}

function getTaskOverrides(): Record<number, Partial<BoardTask>> {
  const stored = localStorage.getItem(TASK_OVERRIDES_KEY);

  if (!stored) {
    return {};
  }

  try {
    return JSON.parse(stored);
  } catch {
    localStorage.removeItem(TASK_OVERRIDES_KEY);
    return {};
  }
}

async function getMockData(): Promise<MockData> {
  const response = await fetch(MOCK_DATA_URL);

  if (!response.ok) {
    throw new Error("Failed to load mock data");
  }

  return response.json();
}

export async function getTasks(): Promise<BoardTask[]> {
  const data = await getMockData();
  const overrides = getTaskOverrides();
  const createdTasks = getCreatedTasks();
  const deletedTaskIds = new Set(getDeletedTaskIds());

  const tasks = data.tasks
    .slice(0, 30)
    .filter((task) => !deletedTaskIds.has(task.id))
    .map((task) => {
      const mergedTask = {
        ...task,
        ...overrides[task.id],
      };

      const assignee = data.users.find(
        (user) => user.id === mergedTask.assigneeId,
      );

      const sprint = data.sprints.find(
        (sprint) => sprint.id === mergedTask.sprintId,
      );

      if (!assignee || !sprint) {
        throw new Error(`Invalid relationship for task ${task.id}`);
      }

      return {
        ...mergedTask,
        assignee,
        sprint,
      };
    });

  return [...tasks, ...createdTasks];
}

export async function updateTask(
  taskId: number,
  updates: Partial<BoardTask>,
): Promise<BoardTask> {
  const tasks = await getTasks();
  const task = tasks.find((task) => task.id === taskId);

  if (!task) {
    throw new Error(`Task ${taskId} not found`);
  }

  const overrides = getTaskOverrides();

  overrides[taskId] = {
    ...overrides[taskId],
    ...updates,
  };

  localStorage.setItem(
    TASK_OVERRIDES_KEY,
    JSON.stringify(overrides),
  );

  return {
    ...task,
    ...updates,
  };
}

export async function createTask(
  task: BoardTask,
): Promise<BoardTask> {
  const createdTasks = getCreatedTasks();

  createdTasks.push(task);

  localStorage.setItem(
    CREATED_TASKS_KEY,
    JSON.stringify(createdTasks),
  );

  return task;
}


function getCreatedTasks(): BoardTask[] {
  const stored = localStorage.getItem(CREATED_TASKS_KEY);

  if (!stored) {
    return [];
  }

  try {
    return JSON.parse(stored);
  } catch {
    localStorage.removeItem(CREATED_TASKS_KEY);
    return [];
  }
}

export async function deleteTask(taskId: number): Promise<void> {
  const createdTasks = getCreatedTasks();

  const isCreatedTask = createdTasks.some(
    (task) => task.id === taskId,
  );

  if (isCreatedTask) {
    const remainingCreatedTasks = createdTasks.filter(
      (task) => task.id !== taskId,
    );

    localStorage.setItem(
      CREATED_TASKS_KEY,
      JSON.stringify(remainingCreatedTasks),
    );
  } else {
    const deletedTaskIds = getDeletedTaskIds();

    if (!deletedTaskIds.includes(taskId)) {
      deletedTaskIds.push(taskId);
    }

    localStorage.setItem(
      DELETED_TASKS_KEY,
      JSON.stringify(deletedTaskIds),
    );
  }

  const overrides = getTaskOverrides();

  delete overrides[taskId];

  localStorage.setItem(
    TASK_OVERRIDES_KEY,
    JSON.stringify(overrides),
  );
}

function getDeletedTaskIds(): number[] {
  const stored = localStorage.getItem(DELETED_TASKS_KEY);

  if (!stored) {
    return [];
  }

  try {
    return JSON.parse(stored);
  } catch {
    localStorage.removeItem(DELETED_TASKS_KEY);
    return [];
  }
}


// export async function addComment(
//   comment: Comment,
// ): Promise<Comment> {
//   const comments = getCreatedComments();

//   comments.push(comment);

//   localStorage.setItem(
//     CREATED_COMMENTS_KEY,
//     JSON.stringify(comments),
//   );

//   return comment;
// }