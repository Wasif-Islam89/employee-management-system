import React, { useEffect, useRef, useState } from "react";
import {
  NOTIFICATIONS_EVENT,
  getNotificationsForUser,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "../../utils/notifications";

const NotificationBell = ({
  recipientRole,
  recipientId,
  onNotificationClick,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(() =>
    getNotificationsForUser(recipientRole, recipientId)
  );
  const containerRef = useRef(null);

  useEffect(() => {
    const syncNotifications = () => {
      setNotifications(getNotificationsForUser(recipientRole, recipientId));
    };

    syncNotifications();
    window.addEventListener(NOTIFICATIONS_EVENT, syncNotifications);
    window.addEventListener("storage", syncNotifications);

    return () => {
      window.removeEventListener(NOTIFICATIONS_EVENT, syncNotifications);
      window.removeEventListener("storage", syncNotifications);
    };
  }, [recipientRole, recipientId]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleItemClick = (notification) => {
    markNotificationAsRead(notification.id, recipientRole, recipientId);
    setIsOpen(false);
    if (onNotificationClick) {
      onNotificationClick(notification);
    }
  };

  const handleMarkOneRead = (e, notificationId) => {
    e.stopPropagation();
    markNotificationAsRead(notificationId, recipientRole, recipientId);
  };

  const handleMarkAllRead = () => {
    markAllNotificationsAsRead(recipientRole, recipientId);
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#E2E8F0] bg-white hover:bg-slate-50 text-[#64748B] hover:text-[#2563EB] flex items-center justify-center transition-colors cursor-pointer"
        aria-label="Notifications"
        aria-expanded={isOpen}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#2563EB] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="fixed sm:absolute right-3 sm:right-0 top-14 sm:top-full sm:mt-2 w-[calc(100vw-24px)] max-w-sm sm:w-96 bg-white border border-[#E2E8F0] rounded-xl shadow-lg z-50 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-[#1E293B]">
                Notifications
              </h3>
              {unreadCount > 0 && (
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#DBEAFE] text-[#2563EB]">
                  {unreadCount} new
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAllRead}
                className="text-[11px] font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
              >
                Mark all as read
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
            {notifications.length === 0 ? (
              <div className="px-4 py-8 text-center text-xs text-[#64748B]">
                No notifications yet.
              </div>
            ) : (
              notifications.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  className={`px-4 py-3 flex items-start gap-3 cursor-pointer transition-colors ${
                    item.read
                      ? "bg-white hover:bg-slate-50/70"
                      : "bg-[#EFF6FF]/60 hover:bg-[#EFF6FF]"
                  }`}
                >
                  <span
                    className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                      item.read ? "bg-slate-300" : "bg-[#2563EB]"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={`text-xs leading-snug ${
                          item.read
                            ? "font-medium text-[#1E293B]"
                            : "font-bold text-[#1E293B]"
                        }`}
                      >
                        {item.title}
                      </p>
                      {!item.read && (
                        <button
                          type="button"
                          onClick={(e) => handleMarkOneRead(e, item.id)}
                          className="text-[10px] font-semibold text-[#2563EB] hover:underline shrink-0 cursor-pointer"
                        >
                          Mark as read
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed break-words whitespace-pre-line">
                      {item.message}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {item.createdDate} • {item.createdTime}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
