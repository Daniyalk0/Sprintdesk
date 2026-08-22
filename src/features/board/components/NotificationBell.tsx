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
        className={`group flex items-center gap-3 rounded-full border px-4 py-1.5 transition-all duration-200 ${
          unreadCount > 0 
            ? "border-indigo-100 bg-indigo-50 hover:bg-indigo-100" 
            : "border-slate-200 bg-white hover:bg-slate-50"
        }`}
      >
        <span className={`text-[10px] font-black uppercase tracking-[0.15em] ${
          unreadCount > 0 ? "text-indigo-600" : "text-slate-500"
        }`}>
          Notices
        </span>
        
        {unreadCount > 0 && (
          <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-indigo-600 px-1.5 text-[10px] font-black text-white shadow-sm">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute right-0 top-12 z-50 w-[360px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          {/* Dropdown Header */}
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/50 px-5 py-4">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-slate-900">
              Activity Feed
            </h2>
            
            {/* Functional Mark All As Read Button */}
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  markAllAsRead();
                }}
                className="text-[9px] font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                [ Mark all read ]
              </button>
            )}
          </div>

          {/* Notifications List */}
          <div className="max-h-[400px] overflow-y-auto divide-y divide-slate-50">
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
                  onClick={() => markAsRead(notification.id)}
                  className={`relative flex w-full flex-col gap-1 p-5 text-left transition-colors ${
                    notification.read ? "bg-white hover:bg-slate-50" : "bg-indigo-50/30 hover:bg-indigo-50/50"
                  }`}
                >
                  {!notification.read && (
                    <div className="absolute left-0 top-0 h-full w-1 bg-indigo-500" />
                  )}

                  <div className="flex items-center justify-between">
                    <p className={`text-sm ${notification.read ? "font-medium text-slate-600" : "font-bold text-slate-900"}`}>
                      {notification.title}
                    </p>
                    {!notification.read && (
                      <span className="text-[8px] font-black text-indigo-600 uppercase tracking-tighter bg-indigo-100 px-1.5 py-0.5 rounded">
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
          <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-3 flex justify-center gap-4">
            <button 
              className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600"
              onClick={() => setOpen(false)}
            >
              Close Panel
            </button>
            <div className="h-4 w-[1px] bg-slate-200" />
            <button 
              className="text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-800"
            >
              View History
            </button>
          </div>
        </div>
      )}
    </div>
  );
}