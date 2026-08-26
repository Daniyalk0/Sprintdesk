import {
  DndContext,
  DragOverlay,
  type DragEndEvent,
  // type DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  TouchSensor,
} from "@dnd-kit/core";
import { useBoardStore } from "../features/board/stores/boardStore";
import KanbanColumn from "../features/board/components/KanbanColumn";
import { useTasks } from "../features/board/hooks/useTask";
import { useState } from "react";
import TaskCard from "../features/board/components/TaskCard";
import TaskDetailsDrawer from "../features/board/components/TaskDetailsDrawer";
import { useCreateTask } from "../features/board/hooks/useCreateTask";
import { AddTaskModal } from "../features/board/components/AddTaskModel";
// import { useQueryClient } from "@tanstack/react-query";
import { useUpdateTask } from "../features/board/hooks/useUpdateTask";

const columns = [
  { status: "backlog" as const, title: "Backlog", color: "bg-slate-400" },
  {
    status: "in-progress" as const,
    title: "In Progress",
    color: "bg-indigo-500",
  },
  { status: "review" as const, title: "Review", color: "bg-amber-500" },
  { status: "done" as const, title: "Done", color: "bg-emerald-500" },
];

export default function BoardPage() {
  const { data: tasks, isLoading, isError } = useTasks();
  const [activeTaskId, setActiveTaskId] = useState<number | null>(null);
  const boardColumns = useBoardStore((state) => state.columns);
  const moveTask = useBoardStore((state) => state.moveTask);
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const addTask = useBoardStore((state) => state.addTask);

  // const queryClient = useQueryClient();

  // Better sensor handling for drag and drop
 const sensors = useSensors(
  useSensor(PointerSensor, {
    activationConstraint: {
      distance: 8,
    },
  }),
  useSensor(TouchSensor, {
    activationConstraint: {
      delay: 250,
      tolerance: 5,
    },
  }),
);

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  if (isError || !tasks) {
    return (
      <div className="rounded-2xl border border-red-100 bg-red-50 p-12 text-center text-red-800">
        <p className="font-bold">Error loading board</p>
        <p className="text-sm">Please refresh the page to try again.</p>
      </div>
    );
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over) {
      setActiveTaskId(null);
      return;
    }

    const taskId = Number(active.id);

    const sourceStatus = columns.find((column) =>
      boardColumns[column.status].includes(taskId),
    )?.status;

    if (!sourceStatus) {
      setActiveTaskId(null);
      return;
    }

    const targetStatus =
      columns.find((column) => column.status === over.id)?.status ??
      columns.find((column) =>
        boardColumns[column.status].includes(Number(over.id)),
      )?.status;

    if (!targetStatus) {
      setActiveTaskId(null);
      return;
    }

    const targetTasks = boardColumns[targetStatus];

    const targetIndex = targetTasks.indexOf(Number(over.id));

    moveTask(
      taskId,
      sourceStatus,
      targetStatus,
      targetIndex === -1 ? targetTasks.length : targetIndex,
    );

    // Update the task's actual status
    if (sourceStatus !== targetStatus) {
      updateTask.mutate({
        taskId,
        updates: {
          status: targetStatus,
        },
      });
    }

    setActiveTaskId(null);
  }

  function handleDragStart(event: any) {
    setActiveTaskId(Number(event.active.id));
  }

  function handleDragCancel() {
    setActiveTaskId(null);
  }

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      {/* Page Header */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Sprint Board
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-500">
            Drag and drop tasks to manage your team's workflow.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAddTaskOpen(true)}
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-indigo-700 active:scale-95"
        >
          Create New Task
        </button>
      </div>

      {/* Kanban Board Area */}
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {columns.map((column) => {
            const columnTasks = boardColumns[column.status]
              .map((taskId) => tasks.find((task) => task.id === taskId))
              .filter((task): task is (typeof tasks)[number] => Boolean(task));

            return (
              <div key={column.status} className="flex flex-col gap-4">
                {/* Column Header Label */}
                <div className="flex items-center gap-2 px-1">
                  <div className={`h-2 w-2 rounded-full ${column.color}`} />
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-600 whitespace-nowrap">
                    {column.title}
                  </h3>
                  <span className="ml-2 rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-black text-slate-500">
                    {columnTasks.length}
                  </span>
                </div>

                <KanbanColumn
                  status={column.status}
                  title={column.title}
                  tasks={columnTasks}
                  onTaskClick={setSelectedTaskId}
                />
              </div>
            );
          })}
        </div>

        {/* Improved Drag Overlay Appearance */}
        <DragOverlay adjustScale={false}>
          {activeTaskId !== null
            ? (() => {
                const activeTask = tasks.find(
                  (task) => task.id === activeTaskId,
                );

                return activeTask ? (
                  <div className="w-full max-w-[320px] rotate-3 cursor-grabbing opacity-90 shadow-2xl">
                    <TaskCard task={activeTask} />
                  </div>
                ) : null;
              })()
            : null}
        </DragOverlay>
      </DndContext>

      {/* Selected Task Floating Indicator */}
      {selectedTaskId && (
        <div className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 animate-bounce">
          <div className="flex items-center gap-3 rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white shadow-2xl">
            <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-400" />
            Active Selection: Task #{selectedTaskId}
            <button
              onClick={() => setSelectedTaskId(null)}
              className="ml-2 border-l border-slate-700 pl-3 text-slate-400 hover:text-white"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      <TaskDetailsDrawer
        task={tasks.find((task) => task.id === selectedTaskId) ?? null}
        onClose={() => setSelectedTaskId(null)}
      />

      <AddTaskModal
        isOpen={isAddTaskOpen}
        onClose={() => setIsAddTaskOpen(false)}
        onSubmit={(data) => {
          const templateTask = tasks[0];
          const newTask = {
            ...templateTask,
            id: Date.now(),
            title: data.title,
            description: data.description,
            priority: data.priority,
            status: data.status,
            dueDate: data.dueDate,
            order: boardColumns[data.status].length + 1,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };

          createTask.mutate(newTask, {
            onSuccess: () => {
              addTask(newTask.id, newTask.status);
              setIsAddTaskOpen(false);
            },
          });
        }}
      />
    </div>
  );
}
