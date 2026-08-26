import type {
  DraggableAttributes,
  DraggableSyntheticListeners,
} from "@dnd-kit/core";
import type { TaskPriority } from "../../../types";
import type { BoardTask } from "../types";
import { LuGripVertical } from "react-icons/lu";

type TaskCardProps = {
  task: BoardTask;
  onClick?: (id: number) => void;
  dragListeners?: DraggableSyntheticListeners;
  dragAttributes?: DraggableAttributes;
  isDragging?: boolean;
};

export default function TaskCard({
  task,
  onClick,
  dragListeners,
  dragAttributes,
  isDragging = false,
}: TaskCardProps) {
  // Priority-based styling mapping
  const priorityStyles: Record<TaskPriority, string> = {
    low: "bg-emerald-50 text-emerald-700 border-emerald-100",
    medium: "bg-amber-50 text-amber-700 border-amber-100",
    high: "bg-rose-50 text-rose-700 border-rose-100",
  };

  return (
    <article
      onClick={() => onClick?.(task.id)}
      className={`group relative flex  min-w-0 flex-col overflow-hidden rounded-xl border bg-white p-4 shadow-sm transition-all duration-200 ${
        isDragging
          ? "border-indigo-500 ring-2 ring-indigo-500/20 shadow-xl"
          : "border-slate-200 hover:border-indigo-300 hover:shadow-md"
      }`}
    >
      {/* Top Row: Priority & ID */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span
          className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-black uppercase tracking-wider ${priorityStyles[task.priority]}`}
        >
          {task.priority}
        </span>
        <span className="truncate text-[10px] font-bold text-slate-300 group-hover:text-slate-400">
          #{task.id.toString().slice(-4)}
        </span>
        <button
          type="button"
          {...dragListeners}
          {...dragAttributes}
          
          className="flex h-7 w-7 touch-none cursor-grab items-center justify-center rounded-md text-slate-300 transition-colors hover:bg-slate-100 hover:text-slate-500 active:cursor-grabbing"
          aria-label={`Drag ${task.title}`}
        >
          <LuGripVertical size={18} />
        </button>
        
      </div>

      {/* Middle Row: Title - Flex grow ensures footer stays at bottom */}
      <div className="flex-grow">
        <h3 className="text-sm font-bold leading-tight text-slate-800 break-words line-clamp-2">
          {task.title}
        </h3>
      </div>

      {/* Bottom Row: Metadata Footer */}
      <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-3">
        {/* Assignee Row */}
        <div className="flex items-center justify-between gap-3">
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-tight text-slate-400">
            Assignee
          </span>
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-indigo-700">
              {task.assignee.name.charAt(0)}
            </div>
            <span className="truncate text-xs font-semibold text-slate-600">
              {task.assignee.name}
            </span>
          </div>
        </div>

        {/* Due Date Row */}
        <div className="flex items-center justify-between gap-3">
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-tight text-slate-400">
            Due Date
          </span>
          <span className="truncate text-xs font-medium text-slate-500">
            {new Date(task.dueDate).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>
      </div>

      {/* Subtle Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1 w-0 bg-indigo-500 transition-all duration-300 group-hover:w-full" />
    </article>
  );
}
