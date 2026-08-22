import { useState } from "react";
import type { TaskPriority, TaskStatus } from "../../../types";

type AddTaskModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    description: string;
    priority: TaskPriority;
    status: TaskStatus;
    dueDate: string;
  }) => void;
};

export function AddTaskModal({
  isOpen,
  onClose,
  onSubmit,
}: AddTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [status, setStatus] = useState<TaskStatus>("backlog");
  const [dueDate, setDueDate] = useState("");

  if (!isOpen) return null;

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      dueDate,
    });

    setTitle("");
    setDescription("");
    setPriority("medium");
    setStatus("backlog");
    setDueDate("");
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Container */}
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl transition-all"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/50 px-8 py-6">
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-900">
              Create New Task
            </h2>
            <p className="mt-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Sprint Alpha / Workspace
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900"
          >
            [ Close ]
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="max-h-[70vh] overflow-y-auto p-8 space-y-6">
          {/* Title Input */}
          <div className="space-y-2">
            <label htmlFor="task-title" className="text-[10px] font-black uppercase tracking-widest text-slate-500">
              Task Title
            </label>
            <input
              id="task-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g., Implement Auth Token Refresh"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
              required
            />
          </div>

          {/* Description Input */}
          <div className="space-y-2">
            <label htmlFor="task-description" className="text-[10px] font-black uppercase tracking-widest text-slate-500">
              Description
            </label>
            <textarea
              id="task-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={3}
              placeholder="Provide context for the team..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
            />
          </div>

          {/* Configuration Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="task-priority" className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                Priority Level
              </label>
              <select
                id="task-priority"
                value={priority}
                onChange={(event) => setPriority(event.target.value as TaskPriority)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="task-status" className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                Initial Status
              </label>
              <select
                id="task-status"
                value={status}
                onChange={(event) => setStatus(event.target.value as TaskStatus)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
              >
                <option value="backlog">Backlog</option>
                <option value="in-progress">In Progress</option>
                <option value="review">Review</option>
                <option value="done">Done</option>
              </select>
            </div>
          </div>

          {/* Date Picker */}
          <div className="space-y-2">
            <label htmlFor="task-due-date" className="text-[10px] font-black uppercase tracking-widest text-slate-500">
              Deadline
            </label>
            <input
              id="task-due-date"
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-500 transition-colors hover:bg-slate-100"
          >
            Discard
          </button>

          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-8 py-3 text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 active:scale-95"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
}