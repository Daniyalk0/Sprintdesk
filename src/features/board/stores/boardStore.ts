import { create } from "zustand";
import type { TaskStatus } from "../../../types";

type Columns = Record<TaskStatus, number[]>;

type BoardState = {
  columns: Columns;
  initialize: (
    tasks: { id: number; status: TaskStatus; order: number }[],
  ) => void;
  addTask: (taskId: number, status: TaskStatus) => void;
//   updateTask: (task: Task) => void;
  moveTask: (
    taskId: number,
    from: TaskStatus,
    to: TaskStatus,
    newIndex: number,
  ) => void;
  deleteTask: (taskId: number, status: TaskStatus) => void;
};

const BOARD_STORAGE_KEY = "sprintdesk_board";

const emptyColumns: Columns = {
  backlog: [],
  "in-progress": [],
  review: [],
  done: [],
};

function saveColumns(columns: Columns) {
  localStorage.setItem(BOARD_STORAGE_KEY, JSON.stringify(columns));
}

function loadColumns(): Columns | null {
  const stored = localStorage.getItem(BOARD_STORAGE_KEY);

  if (!stored) {
    return null;
  }

  try {
    return JSON.parse(stored) as Columns;
  } catch {
    localStorage.removeItem(BOARD_STORAGE_KEY);
    return null;
  }
}

export const useBoardStore = create<BoardState>((set) => ({
  columns: loadColumns() ?? emptyColumns,

  initialize: (tasks) => {
    const storedColumns = loadColumns();

    if (storedColumns) {
      const validTaskIds = new Set(tasks.map((task) => task.id));

      const columns: Columns = {
        backlog: storedColumns.backlog.filter((id) =>
          validTaskIds.has(id),
        ),
        "in-progress": storedColumns["in-progress"].filter((id) =>
          validTaskIds.has(id),
        ),
        review: storedColumns.review.filter((id) =>
          validTaskIds.has(id),
        ),
        done: storedColumns.done.filter((id) =>
          validTaskIds.has(id),
        ),
      };

      const assignedIds = new Set(
        Object.values(columns).flat(),
      );

      for (const task of tasks) {
        if (!assignedIds.has(task.id)) {
          columns[task.status].push(task.id);
        }
      }

      saveColumns(columns);
      set({ columns });
      return;
    }

    const columns: Columns = {
      backlog: [],
      "in-progress": [],
      review: [],
      done: [],
    };

    [...tasks]
      .sort((a, b) => a.order - b.order)
      .forEach((task) => {
        columns[task.status].push(task.id);
      });

    saveColumns(columns);
    set({ columns });
  },

  addTask: (taskId, status) => {
    set((state) => {
      const columns = {
        ...state.columns,
        [status]: [...state.columns[status], taskId],
      };

      saveColumns(columns);

      return { columns };
    });
  },


  moveTask: (taskId, from, to, newIndex) => {
    set((state) => {
      const columns = {
        ...state.columns,
        [from]: [...state.columns[from]],
        [to]: [...state.columns[to]],
      };

      const oldIndex = columns[from].indexOf(taskId);

      if (oldIndex === -1) {
        return state;
      }

      columns[from].splice(oldIndex, 1);

      if (from === to && oldIndex < newIndex) {
        newIndex -= 1;
      }

      columns[to].splice(newIndex, 0, taskId);

      saveColumns(columns);

      return { columns };
    });
  },

  deleteTask: (taskId, status) => {
    set((state) => {
      const columns = {
        ...state.columns,
        [status]: state.columns[status].filter(
          (id) => id !== taskId,
        ),
      };

      saveColumns(columns);

      return { columns };
    });
  },
}));