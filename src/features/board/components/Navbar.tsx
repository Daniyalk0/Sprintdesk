// components/Navbar.tsx
import { Menu, X, ChevronRight, Search } from "lucide-react";
import NotificationBell from "./NotificationBell";
// import NotificationBell from "../features/board/components/NotificationBell";

interface NavbarProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (val: boolean) => void;
}

export const Navbar = ({ isMobileMenuOpen, setIsMobileMenuOpen }: NavbarProps) => {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center py-2 justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md md:px-8">
      {/* Left: Mobile Toggle & Breadcrumbs */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-slate-600 md:hidden"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="hidden items-center gap-2 md:flex">
          <span className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">Project</span>
          <ChevronRight size={12} className="text-slate-300" />
          <span className="text-sm font-bold text-slate-900">Sprint Alpha</span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4 md:gap-6">
        {/* <button className="hidden text-slate-400 transition-colors hover:text-indigo-600 lg:block">
          <Search size={20} />
        </button> */}

        <NotificationBell />
        
        <div className="h-6 w-[1px] bg-slate-200" />
        
        <div className="flex items-center gap-3">
          <div className="hidden text-right md:block">
            <p className="text-xs font-bold text-slate-900 leading-none">Admin User</p>
            <p className="mt-1 text-[10px] font-medium text-slate-500 uppercase">Standard</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-[10px] font-black text-white ring-2 ring-slate-100">
            AD
          </div>
        </div>
      </div>
    </header>
  );
};