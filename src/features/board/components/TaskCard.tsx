import type { BoardTask } from "../types";

type TaskCardProps = {
  task: BoardTask;
  onClick?: (id: number) => void;
};

export default function TaskCard({ task, onClick }: TaskCardProps) {
  // Priority-based styling mapping
  const priorityStyles = {
    low: "bg-emerald-50 text-emerald-700 border-emerald-100",
    medium: "bg-amber-50 text-amber-700 border-amber-100",
    high: "bg-rose-50 text-rose-700 border-rose-100",
  };

  return (
    <article 
      onClick={() => onClick?.(task.id)}
      className="group relative flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:border-indigo-300 hover:shadow-md active:scale-[0.98] cursor-grab active:cursor-grabbing"
    >
      {/* Top Row: Priority Badge */}
      <div className="flex items-center justify-between">
        <span className={`rounded-md border px-2 py-0.5 text-[10px] font-black uppercase tracking-wider ${priorityStyles[task.priority]}`}>
          {task.priority}
        </span>
        
        {/* Subtle Indicator for Task ID */}
        <span className="text-[10px] font-bold text-slate-300 group-hover:text-slate-400">
          #{task.id.toString().slice(-4)}
        </span>
      </div>

      {/* Middle Row: Title */}
      <h3 className="text-sm font-bold leading-snug text-slate-800 line-clamp-2 min-h-[2.5rem]">
        {task.title}
      </h3>

      {/* Bottom Row: Metadata Footer */}
      <div className="mt-1 flex flex-col gap-2 border-t border-slate-50 pt-3">
        {/* Assignee Row */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-tight text-slate-400">
            Assignee
          </span>
          <div className="flex items-center gap-1.5">
            {/* Visual Avatar Placeholder (Initial) */}
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-indigo-700">
              {task.assignee.name.charAt(0)}
            </div>
            <span className="text-xs font-semibold text-slate-600">
              {task.assignee.name}
            </span>
          </div>
        </div>

        {/* Due Date Row */}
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

      {/* Subtle Progress Bar (Purely Visual for Polish) */}
      <div className="absolute bottom-0 left-0 h-1 w-0 rounded-b-xl bg-indigo-500 transition-all duration-300 group-hover:w-full" />
    </article>
  );
}