import { useState, useRef, useEffect } from "react";
import { useNotificationStore } from "../../../stores/notificationStore";

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const notifications = useNotificationStore((state) => state.notifications);
  const markAsRead = useNotificationStore((state) => state.markAsRead);
  const markAllAsRead = useNotificationStore((state) => state.markAllAsRead);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

return (
  <div className="relative" ref={containerRef}>
    {/* Trigger Button */}
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className={`group flex items-center gap-2 rounded-full border px-3 py-1.5 transition-all duration-200 sm:gap-3 sm:px-4 ${
        unreadCount > 0 
          ? "border-indigo-100 bg-indigo-50 hover:bg-indigo-100" 
          : "border-slate-200 bg-white hover:bg-slate-50"
      }`}
    >
      <span className={`text-[10px] font-black uppercase tracking-[0.15em] ${
        unreadCount > 0 ? "text-indigo-600" : "text-slate-500"
      }`}>
        {/* Hidden on very small screens to save space */}
        <span className="hidden xs:inline">Notices</span>
        <span className="xs:hidden">Feed</span>
      </span>
      
      {unreadCount > 0 && (
        <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-indigo-600 px-1.5 text-[10px] font-black text-white shadow-sm shadow-indigo-200">
          {unreadCount}
        </span>
      )}
    </button>

    {/* Dropdown Menu */}
    {open && (
      <>
        {/* Mobile Backdrop: Closes menu when clicking outside on mobile */}
        <div 
          className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm md:hidden" 
          onClick={() => setOpen(false)} 
        />

        <div className="fixed inset-x-4 top-20 z-50 flex max-h-[calc(100vh-120px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl md:absolute md:inset-auto md:right-0 md:top-12 md:w-[380px]">
          
          {/* Dropdown Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-slate-50/50 px-5 py-4">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-slate-900">
              Activity Feed
            </h2>
            
            <div className="flex items-center gap-4">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    markAllAsRead();
                  }}
                  className="text-[9px] font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-800"
                >
                  Mark Read
                </button>
              )}
              {/* Mobile Only Close X */}
              <button onClick={() => setOpen(false)} className="text-slate-400 md:hidden">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="overflow-y-auto divide-y divide-slate-50">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 px-8 text-center">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">
                  Zero Notifications
                </p>
                <p className="mt-1 text-xs text-slate-400">Everything is up to date.</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <button
                  key={notification.id}
                  type="button"
                  onClick={() => {
                    markAsRead(notification.id);
                    // Close on mobile after selection if needed
                    // if (window.innerWidth < 768) setOpen(false);
                  }}
                  className={`relative flex w-full flex-col gap-1 p-4 text-left transition-colors sm:p-5 ${
                    notification.read ? "bg-white hover:bg-slate-50" : "bg-indigo-50/30 hover:bg-indigo-50/50"
                  }`}
                >
                  {!notification.read && (
                    <div className="absolute left-0 top-0 h-full w-1 bg-indigo-500" />
                  )}

                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-sm leading-tight ${notification.read ? "font-medium text-slate-600" : "font-bold text-slate-900"}`}>
                      {notification.title}
                    </p>
                    {!notification.read && (
                      <span className="shrink-0 rounded bg-indigo-100 px-1.5 py-0.5 text-[8px] font-black uppercase tracking-tighter text-indigo-600">
                        New
                      </span>
                    )}
                  </div>

                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-500">
                    {notification.message}
                  </p>
                  
                  <p className="mt-2 text-[9px] font-bold uppercase tracking-wider text-slate-300">
                    {new Date(notification.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </button>
              ))
            )}
          </div>

          {/* Dropdown Footer */}
          <div className="shrink-0 border-t border-slate-100 bg-slate-50/50 px-5 py-3">
            <button className="w-full rounded-lg bg-white border border-slate-200 py-2 text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-colors md:border-none md:bg-transparent md:text-indigo-600">
              View History
            </button>
          </div>
        </div>
      </>
    )}
  </div>
);
}