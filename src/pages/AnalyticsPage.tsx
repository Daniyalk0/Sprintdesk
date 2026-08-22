import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTasks } from "../features/board/hooks/useTask";

// Theme Colors
const COLORS = {
  backlog: "#94a3b8",    // Slate 400
  "in-progress": "#4f46e5", // Indigo 600
  review: "#f59e0b",     // Amber 500
  done: "#10b981",       // Emerald 500
  low: "#10b981",
  medium: "#f59e0b",
  high: "#ef4444",
};

export default function AnalyticsPage() {
  const { data: tasks, isLoading, isError } = useTasks();

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  if (isError || !tasks) {
    return (
      <div className="rounded-xl border border-red-100 bg-red-50 p-8 text-center text-red-800">
        Failed to load analytics data.
      </div>
    );
  }

  // Data Formatting
  const statusData = [
    { name: "Backlog", value: tasks.filter((t) => t.status === "backlog").length, color: COLORS.backlog },
    { name: "In Progress", value: tasks.filter((t) => t.status === "in-progress").length, color: COLORS["in-progress"] },
    { name: "Review", value: tasks.filter((t) => t.status === "review").length, color: COLORS.review },
    { name: "Done", value: tasks.filter((t) => t.status === "done").length, color: COLORS.done },
  ];

  const priorityData = [
    { name: "Low", value: tasks.filter((t) => t.priority === "low").length, fill: COLORS.low },
    { name: "Medium", value: tasks.filter((t) => t.priority === "medium").length, fill: COLORS.medium },
    { name: "High", value: tasks.filter((t) => t.priority === "high").length, fill: COLORS.high },
  ];

  const completionData = [
    { name: "Mon", completed: 2, remaining: 8 },
    { name: "Tue", completed: 4, remaining: 6 },
    { name: "Wed", completed: counts().done, remaining: tasks.length - counts().done },
  ];

  function counts() {
    return {
      done: tasks?.filter((t) => t.status === "done").length || 0,
    };
  }

  const velocityData = [
    { sprint: "Sprint 1", completed: 12 },
    { sprint: "Sprint 2", completed: 19 },
    { sprint: "Sprint 3", completed: 15 },
    { sprint: "Current", completed: counts().done },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-4 md:p-8">
      {/* Header */}
      <header className="flex flex-col gap-1 border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Analytics</h1>
        <p className="text-base text-slate-500">Performance metrics and sprint health reports.</p>
      </header>

      {/* Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        
        {/* Sprint Velocity */}
        <ChartCard 
          title="Sprint Velocity" 
          subtitle="Tasks completed per sprint cycle"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={velocityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="sprint" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }} 
                dy={10}
              />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip cursor={{ fill: '#f8fafc' }} content={<CustomTooltip />} />
              <Bar dataKey="completed" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Task Status - Donut Chart */}
        <ChartCard 
          title="Task Status Distribution" 
          subtitle="Current workload balance"
        >
          <div className="flex h-full flex-col items-center justify-center sm:flex-row">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex w-full flex-wrap justify-center gap-4 px-4 sm:w-48 sm:flex-col sm:justify-start">
              {statusData.map((s) => (
                <div key={s.name} className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">{s.name}</span>
                  <span className="ml-auto text-xs font-medium text-slate-400">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>

        {/* Priority Breakdown */}
        <ChartCard 
          title="Priority Breakdown" 
          subtitle="Risk assessment by task priority"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={priorityData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 12, fontWeight: 700 }}
              />
              <Tooltip cursor={{ fill: '#f8fafc' }} content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Completion Trend */}
        <ChartCard 
          title="Workload Trend" 
          subtitle="Completed vs Remaining tasks over time"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={completionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }} 
                dy={10}
              />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="completed" 
                stroke="#10b981" 
                strokeWidth={3} 
                dot={{ r: 4, fill: "#10b981", strokeWidth: 2, stroke: "#fff" }} 
                activeDot={{ r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="remaining" 
                stroke="#94a3b8" 
                strokeWidth={2} 
                strokeDasharray="5 5"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}

// Custom Components for the UI
function ChartCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>
      <div className="h-64 w-full">
        {children}
      </div>
    </section>
  );
}

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-xl">
        {label && <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">{label}</p>}
        {payload.map((item: any, index: number) => (
          <div key={index} className="flex items-center gap-2 py-0.5">
            <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.color || item.fill }} />
            <span className="text-xs font-semibold text-slate-600">{item.name}:</span>
            <span className="text-xs font-black text-slate-900">{item.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
}