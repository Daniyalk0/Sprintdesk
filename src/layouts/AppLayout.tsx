import { Outlet, useNavigate, NavLink } from "react-router-dom";
import { useState } from "react";
import { useAuthStore } from "../stores/authStore";
import { useNotifications } from "../features/board/hooks/useNotifications";
// import { Sidebar } from "./components/Sidebar";
// import { Navbar } from "./components/Navbar";
import { LogOut, X } from "lucide-react";
import { Sidebar } from "../features/board/components/Sidebar";
import { Navbar } from "../features/board/components/Navbar";

export default function AppLayout() {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  useNotifications();

  function handleLogout() {
    logout();
    localStorage.removeItem("sprintdesk_refresh_token");
    navigate("/login", { replace: true });
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 text-slate-900">
      <Sidebar onLogout={handleLogout} />

      <div className="relative flex flex-1 flex-col overflow-y-auto">
        <Navbar 
          isMobileMenuOpen={isMobileMenuOpen} 
          setIsMobileMenuOpen={setIsMobileMenuOpen} 
        />

        {/* Mobile Nav Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-40 bg-slate-900 p-8 md:hidden">
             <div className="flex justify-between items-center mb-12">
                <span className="text-xl font-black text-white">SPRINT<span className="text-indigo-500">DESK</span></span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-white"><X size={32}/></button>
             </div>
             <nav className="flex flex-col gap-6">
                {[
                  { to: "/dashboard", label: "Overview" },
                  { to: "/board", label: "Sprint Board" },
                  { to: "/analytics", label: "Performance" },
                ].map((item) => (
                  <NavLink 
                    key={item.to} 
                    to={item.to} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-3xl font-black text-white uppercase tracking-tighter"
                  >
                    {item.label}
                  </NavLink>
                ))}
                <button 
                  onClick={handleLogout}
                  className="mt-8 flex items-center gap-2 text-sm font-bold text-red-400 uppercase tracking-widest"
                >
                  <LogOut size={18}/> Logout
                </button>
             </nav>
          </div>
        )}

        <main className="p-4 md:p-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>

        <footer className="mt-auto flex h-10 w-full items-center justify-between border-t border-slate-200 bg-white px-8 text-[9px] font-bold uppercase tracking-widest text-slate-400">
          <span>Sprintflow v1.0.4</span>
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