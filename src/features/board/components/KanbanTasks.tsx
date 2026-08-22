import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { BoardTask } from "../types";

type KanbanTaskProps = {
  task: BoardTask;
  onClick: (id: number) => void;
};

export default function KanbanTask({ task, onClick }: KanbanTaskProps) {
  const { 
    attributes, 
    listeners, 
    setNodeRef, 
    transform, 
    transition, 
    isDragging 
  } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
    zIndex: isDragging ? 50 : "auto",
  };

  const priorityStyles = {
    low: "bg-emerald-50 text-emerald-700 border-emerald-100",
    medium: "bg-amber-50 text-amber-700 border-amber-100",
    high: "bg-rose-50 text-rose-700 border-rose-100",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group relative flex flex-col gap-3 rounded-xl border bg-white p-4 transition-all duration-200 ${
        isDragging 
          ? "border-indigo-500 ring-2 ring-indigo-500/20 shadow-xl" 
          : "border-slate-200 shadow-sm hover:border-indigo-300 hover:shadow-md"
      }`}
    >
      {/* Top Row: Priority & Drag Handle */}
      <div className="flex items-center justify-between">
        <span className={`rounded-md border px-2 py-0.5 text-[10px] font-black uppercase tracking-wider ${priorityStyles[task.priority]}`}>
          {task.priority}
        </span>

        {/* Custom Text-Based Drag Handle */}
        <button
          type="button"
          {...listeners}
          {...attributes}
          className="flex h-6 w-8 cursor-grab flex-col items-center justify-center gap-[2px] rounded-md transition-colors hover:bg-slate-100 active:cursor-grabbing"
          aria-label={`Drag ${task.title}`}
        >
          <span className="h-[2px] w-4 bg-slate-300" />
          <span className="h-[2px] w-4 bg-slate-300" />
          <span className="h-[2px] w-4 bg-slate-300" />
        </button>
      </div>

      {/* Middle Row: Content Area (Clickable) */}
      <div 
        className="cursor-pointer" 
        onClick={() => onClick(task.id)}
      >
        <h3 className="text-sm font-bold leading-snug text-slate-800 line-clamp-2 min-h-[2.5rem]">
          {task.title}
        </h3>

        {/* Metadata Footer */}
        <div className="mt-3 flex flex-col gap-2 border-t border-slate-50 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-tight text-slate-400">
              Assignee
            </span>
            <div className="flex items-center gap-1.5">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-indigo-700">
                {task.assignee.name.charAt(0)}
              </div>
              <span className="text-xs font-semibold text-slate-600">
                {task.assignee.name}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-tight text-slate-400">
              Due Date
            </span>
            <span className="text-xs font-medium text-slate-500">
              {new Date(task.dueDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>
      </div>

      {/* Interaction Indicator */}
      {!isDragging && (
        <div className="absolute bottom-0 left-0 h-1 w-0 rounded-b-xl bg-indigo-500 transition-all duration-300 group-hover:w-full" />
      )}
    </div>
  );
}