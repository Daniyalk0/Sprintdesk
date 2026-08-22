import { useDroppable } from "@dnd-kit/core";
import type { TaskStatus } from "../../../types";
import type { BoardTask } from "../types";
import KanbanTask from "./KanbanTasks";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

type KanbanColumnProps = {
  status: TaskStatus;
  title: string;
  tasks: BoardTask[];
  onTaskClick: (taskId: number) => void;
};

export default function KanbanColumn({
  status,
  tasks,
  onTaskClick,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  return (
    <section
      ref={setNodeRef}
      className={`relative flex min-h-[500px] flex-col rounded-2xl border-2 transition-all duration-200 ${
        isOver 
          ? "border-dashed border-indigo-300 bg-indigo-50/50" 
          : "border-transparent bg-slate-50/50"
      }`}
    >
      {/* Visual Drop Indicator (Top bar) */}
      <div 
        className={`h-1.5 w-full rounded-t-2xl transition-opacity duration-200 ${
          isOver ? "bg-indigo-500 opacity-100" : "bg-transparent opacity-0"
        }`} 
      />

      <div className="flex flex-1 flex-col p-3">
        <SortableContext
          items={tasks.map((task) => task.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="flex flex-1 flex-col gap-3">
            {tasks.map((task) => (
              <KanbanTask
                key={task.id}
                task={task}
                onClick={() => onTaskClick(task.id)}
              />
            ))}

            {/* Empty State / Drop Target Area */}
            {tasks.length === 0 && (
              <div className="flex flex-1 flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 p-8 text-center">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  No Tasks
                </p>
                <p className="mt-1 text-xs font-medium text-slate-400">
                  Drop here to assign
                </p>
              </div>
            )}
            
            {/* Subtle "Add" placeholder that appears on hover of the column */}
            <div className="group mt-auto pt-4">
               <div className="h-12 w-full rounded-xl border-2 border-dashed border-transparent transition-all group-hover:border-slate-200 flex items-center justify-center">
                  <span className="text-xs font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    + Move items here
                  </span>
               </div>
            </div>
          </div>
        </SortableContext>
      </div>

      {/* Decorative Corner (Pure CSS) */}
      <div className="absolute bottom-2 right-2 pointer-events-none opacity-10">
        <div className="grid grid-cols-2 gap-1">
          <div className="h-1 w-1 rounded-full bg-slate-900" />
          <div className="h-1 w-1 rounded-full bg-slate-900" />
          <div className="h-1 w-1 rounded-full bg-slate-900" />
          <div className="h-1 w-1 rounded-full bg-slate-900" />
        </div>
      </div>
    </section>
  );
}