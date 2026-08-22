import { useEffect, useState } from "react";
import type { BoardTask } from "../types";
import { useUpdateTask } from "../hooks/useUpdateTask";
import { useAddComment } from "../hooks/useAddComment";
import { useTaskComments } from "../hooks/useTaskComments";
import { useDeleteTask } from "../hooks/useDeleteTask";

type TaskDetailsDrawerProps = {
  task: BoardTask | null;
  onClose: () => void;
};

export default function TaskDetailsDrawer({
  task,
  onClose,
}: TaskDetailsDrawerProps) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [priority, setPriority] = useState(task?.priority ?? "medium");
  const [dueDate, setDueDate] = useState(task?.dueDate ?? "");
  const [commentText, setCommentText] = useState("");

  const comments = useTaskComments(task?.id ?? null);
  const addComment = useAddComment();
  const deleteTask = useDeleteTask();
  const updateTask = useUpdateTask();

  useEffect(() => {
    if (task) {
      setTitle(task.title ?? "");
      setDescription(task.description ?? "");
      setPriority(task.priority ?? "medium");
      setDueDate(task.dueDate ?? "");
    }
  }, [task]);

  if (!task) return null;

  function handleSave() {
    updateTask.mutate({
      taskId: task!.id,
      updates: { title, description, priority, dueDate },
    });
  }

  function handleDelete() {
    if (window.confirm(`Delete "${task?.title}"?`)) {
      deleteTask.mutate(task!.id, { onSuccess: onClose });
    }
  }

  function handleAddComment() {
    if (!commentText.trim()) return;
    addComment.mutate(
      { taskId: task!.id, message: commentText.trim() },
      { onSuccess: () => setCommentText("") }
    );
  }

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Drawer */}
      <aside className="fixed right-0 top-0 z-50 flex h-full w-full max-w-lg flex-col border-l border-slate-200 bg-white shadow-2xl transition-transform">
        {/* Header */}
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-8">
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">Task Details</h2>
            <p className="text-[10px] font-bold text-indigo-600">ID: #{task.id.toString().slice(-6)}</p>
          </div>
          <button
            onClick={onClose}
            className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900"
          >
            Close <span className="text-lg transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>

        {/* Content Area (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          
          {/* Edit Form */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="border-t border-slate-100 pt-8">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6">Activity Feed</h3>
            
            <div className="space-y-6">
              {comments.data?.map((comment) => (
                <div key={comment.id} className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-black text-slate-600">
                    U
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-slate-900">User</span>
                      <span className="text-[10px] font-bold text-slate-400">
                        {new Date(comment.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{comment.message}</p>
                  </div>
                </div>
              ))}

              {/* Add Comment Input */}
              <div className="relative mt-4">
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full rounded-2xl border border-slate-100 bg-slate-50 p-4 pb-14 text-sm focus:border-indigo-200 focus:outline-none focus:ring-0"
                />
                <div className="absolute bottom-3 right-3">
                  <button
                    onClick={handleAddComment}
                    disabled={!commentText.trim() || addComment.isPending}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white transition-all hover:bg-black disabled:opacity-30"
                  >
                    Post Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/50 p-6">
          <button
            onClick={handleDelete}
            className="text-[10px] font-black uppercase tracking-widest text-rose-500 hover:text-rose-700"
          >
            [ Delete Task ]
          </button>
          
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="rounded-xl px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={updateTask.isPending}
              className="rounded-xl bg-indigo-600 px-8 py-3 text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 active:scale-95"
            >
              {updateTask.isPending ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
