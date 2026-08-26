import { useTasks } from "../features/board/hooks/useTask";

const columns = [
  { status: "backlog", label: "Backlog", color: "bg-slate-100 text-slate-700" },
  { status: "in-progress", label: "In Progress", color: "bg-blue-50 text-blue-700" },
  { status: "review", label: "Review", color: "bg-amber-50 text-amber-700" },
  { status: "done", label: "Done", color: "bg-emerald-50 text-emerald-700" },
] as const;

export default function DashboardPage() {
  const { data: tasks, isLoading, isError } = useTasks();

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
          <p className="text-sm font-medium text-slate-500">Loading your workspace...</p>
        </div>
      </div>
    );
  }

  if (isError || !tasks) {
    return (
      <div className="rounded-xl border border-red-100 bg-red-50 p-8 text-center">
        <p className="text-sm font-semibold text-red-800">Failed to load dashboard</p>
        <p className="mt-1 text-xs text-red-600">Please check your connection and try again.</p>
      </div>
    );
  }

  const counts = columns.reduce(
    (result, column) => {
      result[column.status] = tasks.filter(
        (task) => task.status === column.status,
      ).length;
      return result;
    },
    {} as Record<(typeof columns)[number]["status"], number>,
  );

  const completedPercentage =
    tasks.length === 0
      ? 0
      : Math.round((counts.done / tasks.length) * 100);

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-4 md:p-8">
      {/* Header Section */}
      <header className="flex flex-col gap-1 border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Sprint Overview
        </h1>
        <p className="text-base text-slate-500">
          Real-time statistics and progress for your current cycle.
        </p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          label="Total Tasks"
          value={tasks.length}
          description="Assigned to sprint"
          highlight
        />
        {columns.map((column) => (
          <StatCard
            key={column.status}
            label={column.label}
            value={counts[column.status]}
            colorVariant={column.status}
          />
        ))}
      </div>

      {/* Main Content Grid */}
     <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8">
  {/* Recent Tasks List */}
  <div className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-2">
    <div className="border-b border-slate-100 p-4 sm:p-6">
      <h2 className="text-base font-bold text-slate-900 sm:text-lg">Recent Activity</h2>
      <p className="text-xs text-slate-500 sm:text-sm">The latest task updates across the board.</p>
    </div>

    <div className="divide-y divide-slate-100">
      {recentTasks.map((task) => {
        const columnInfo = columns.find(c => c.status === task.status);
        return (
          <div
            key={task.id}
            className="group flex flex-col gap-3 p-4 transition-colors hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-800">
                {task.title}
              </p>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                  Assignee:
                </span>
                <span className="text-xs font-medium text-slate-600">
                  {task.assignee.name}
                </span>
              </div>
            </div>

            {/* Status Badge - Fixed width on desktop, auto on mobile */}
            <div className="flex shrink-0 items-center sm:block">
              <span className={`inline-flex rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-tight ${columnInfo?.color}`}>
                {task.status.replace("-", " ")}
              </span>
            </div>
          </div>
        );
      })}
    </div>
    
    <div className="mt-auto border-t border-slate-100 p-4">
      <button className="w-full text-center text-xs font-bold uppercase tracking-widest text-indigo-600 hover:text-indigo-700 sm:w-auto sm:text-left">
        View Full Board →
      </button>
    </div>
  </div>

  {/* Sprint Progress Circle */}
  <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
    <div className="text-center">
      <h2 className="text-base font-bold text-slate-900 sm:text-lg">Sprint Progress</h2>
      <p className="mb-6 text-xs text-slate-500 sm:mb-8 sm:text-sm">Velocity towards Done</p>
    </div>

    {/* SVG Container - Responsive sizing */}
    <div className="relative flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48">
      <svg className="absolute h-full w-full -rotate-90 transform" viewBox="0 0 192 192">
        <circle
          cx="96"
          cy="96"
          r="88"
          stroke="currentColor"
          strokeWidth="12"
          fill="transparent"
          className="text-slate-100"
        />
        <circle
          cx="96"
          cy="96"
          r="88"
          stroke="currentColor"
          strokeWidth="12"
          fill="transparent"
          strokeDasharray={552.92}
          strokeDashoffset={552.92 - (552.92 * completedPercentage) / 100}
          strokeLinecap="round"
          className="text-indigo-600 transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="text-center">
        <span className="text-3xl font-black text-slate-900 sm:text-5xl">{completedPercentage}%</span>
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Complete</p>
      </div>
    </div>

    <div className="mt-8 grid w-full grid-cols-2 gap-4 border-t border-slate-100 pt-8">
      <div className="text-center">
        <p className="text-xl font-bold text-slate-900 sm:text-2xl">{counts.done}</p>
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Completed</p>
      </div>
      <div className="border-l border-slate-100 text-center">
        <p className="text-xl font-bold text-slate-900 sm:text-2xl">{tasks.length - counts.done}</p>
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Remaining</p>
      </div>
    </div>
  </div>
</div>
    </div>
  );
}

type StatCardProps = {
  label: string;
  value: number;
  description?: string;
  highlight?: boolean;
  colorVariant?: "backlog" | "in-progress" | "review" | "done";
};

function StatCard({ label, value, description, highlight, colorVariant }: StatCardProps) {
  const variants = {
    backlog: "border-l-slate-400",
    "in-progress": "border-l-blue-500",
    review: "border-l-amber-500",
    done: "border-l-emerald-500",
  };

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md ${colorVariant ? `border-l-4 ${variants[colorVariant]}` : ''}`}>
      <div className="relative z-10">
        <p className={`text-xs font-bold uppercase tracking-widest ${highlight ? 'text-indigo-600' : 'text-slate-500'}`}>
          {label}
        </p>
        <p className="mt-2 text-4xl font-black tracking-tight text-slate-900">
          {value}
        </p>
        {description && (
          <p className="mt-1 text-xs font-medium text-slate-400">
            {description}
          </p>
        )}
      </div>
      
      {/* Decorative background element (Text-based) */}
      <div className="absolute -bottom-2 -right-2 select-none opacity-[0.03]">
        <span className="text-6xl font-black">{value}</span>
      </div>
    </div>
  );
}