// components/Sidebar.tsx
import { NavLink } from "react-router-dom";
import { LayoutGrid, Kanban, BarChart3, LogOut } from "lucide-react";

const navItems = [
  { to: "/dashboard", label: "Overview", icon: LayoutGrid },
  { to: "/board", label: "Sprint Board", icon: Kanban },
  { to: "/analytics", label: "Performance", icon: BarChart3 },
];

export const Sidebar = ({ onLogout }: { onLogout: () => void }) => {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `group flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all rounded-lg ${
      isActive
        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/40"
        : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
    }`;

  return (
    <aside className="hidden w-64 flex-col bg-slate-900 md:flex">
      <div className="flex h-20 items-center px-8">
        <span className="text-xl font-black tracking-tighter text-white uppercase">
          Sprint<span className="text-indigo-500">Flow</span>
        </span>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-4">
        <p className="mb-4 px-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
          Management
        </p>
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={navLinkClass}>
            <item.icon size={18} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-800 p-4">
        <button
          onClick={onLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 py-3 text-[10px] font-black uppercase tracking-widest text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};