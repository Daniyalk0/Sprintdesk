import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuthStore } from "../stores/authStore";
import { useNotifications } from "../features/board/hooks/useNotifications";
import NotificationBell from "../features/board/components/NotificationBell";

export default function AppLayout() {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Polling notifications
  useNotifications();

  function handleLogout() {
    logout();
    localStorage.removeItem("sprintdesk_refresh_token");
    navigate("/login", { replace: true });
  }

  const navItems = [
    { to: "/dashboard", label: "Overview" },
    { to: "/board", label: "Sprint Board" },
    { to: "/analytics", label: "Performance" },
  ];

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `group flex items-center justify-between px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all ${
      isActive
        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20"
        : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
    }`;

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 text-slate-900">
      {/* Sidebar - Desktop */}
      <aside className="hidden w-64 flex-col bg-slate-900 md:flex">
        <div className="flex h-20 items-center px-8">
          <span className="text-xl font-black tracking-tighter text-white">
            SPRINT<span className="text-indigo-500">DESK</span>
          </span>
        </div>

        <nav className="flex-1 space-y-1 px-4 py-4">
          <p className="mb-4 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
            Management
          </p>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {item.label}
              <span className="opacity-0 transition-opacity group-hover:opacity-100">→</span>
            </NavLink>
          ))}
        </nav>

        {/* User / Bottom Section */}
        <div className="border-t border-slate-800 p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center rounded-xl border border-slate-700 py-3 text-[10px] font-black uppercase tracking-widest text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md md:px-8">
          {/* Mobile Menu Toggle (Text-based) */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-[10px] font-black uppercase tracking-widest md:hidden"
          >
            {isMobileMenuOpen ? "[ Close ]" : "[ Menu ]"}
          </button>

          {/* Breadcrumb / Context */}
          <div className="hidden items-center gap-2 md:flex">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Project</span>
            <span className="text-[10px] font-black text-slate-300">/</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Sprint Alpha</span>
          </div>

          <div className="flex items-center gap-6">
            <NotificationBell />
            
            <div className="h-8 w-[1px] bg-slate-200" />
            
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-900 leading-none">Admin User</p>
                <p className="mt-1 text-[10px] font-medium text-slate-500 leading-none">Standard Plan</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-xs font-black text-white">
                AD
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Nav Overlay */}
        {isMobileMenuOpen && (
          <div className="absolute inset-0 z-40 bg-slate-900 md:hidden">
             <nav className="flex flex-col p-8 gap-6">
                {navItems.map((item) => (
                  <NavLink 
                    key={item.to} 
                    to={item.to} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-black text-white uppercase tracking-tighter"
                  >
                    {item.label}
                  </NavLink>
                ))}
                <button 
                  onClick={handleLogout}
                  className="mt-8 text-left text-sm font-bold text-indigo-400 uppercase tracking-widest"
                >
                  Logout
                </button>
             </nav>
          </div>
        )}

        <main className="mx-auto w-full max-w-7xl flex-1">
          <Outlet />
        </main>

        {/* Sub-footer / Status bar */}
        <footer className="flex h-10 w-full items-center justify-between border-t border-slate-200 bg-white px-8 text-[9px] font-bold uppercase tracking-widest text-slate-400">
          <span>SprintDesk v1.0.4</span>
          <div className="flex gap-4">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> System Online
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}