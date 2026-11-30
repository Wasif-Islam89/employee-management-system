import React, { useState } from "react";
import { setLocalStorage } from "../../utils/localStorage";
import NotificationBell from "./NotificationBell";
import { getTimeGreeting } from "../../utils/notifications";

const Header = (props) => {
  const [username, setUsername] = useState("");

  // if (!data) {
  //   setUsername("Admin");
  // } else {
  //   setUsername(data.firstName);
  // }

  const logOutUser = () => {
    localStorage.setItem("loggedInUser", "");
    props.changeUser("");
    // window.location.reload();
  };

  if (props.data) {
    const firstName = props.data?.firstName || "Employee";
    const initial = firstName.trim().charAt(0).toUpperCase() || "E";
    const profilePicture = props.data?.profilePicture || "";

    return (
      <header className="bg-white border-b border-slate-200/80 px-3 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          {props.onMenuClick && (
            <button
              type="button"
              onClick={props.onMenuClick}
              className="lg:hidden p-1.5 sm:p-2 -ml-1.5 sm:-ml-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer shrink-0"
              aria-label="Open navigation menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          )}
          <h1 className="text-base sm:text-xl lg:text-[26px] font-bold text-[#1E293B] tracking-tight truncate leading-tight">
            {getTimeGreeting()}, {firstName}!
          </h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <NotificationBell
            recipientRole="employee"
            recipientId={props.data?.Id}
            onNotificationClick={props.onNotificationClick}
          />

          <button
            type="button"
            onClick={props.onProfileClick}
            className="group flex items-center gap-2 sm:gap-3 shrink-0 px-1.5 sm:px-2.5 py-1.5 -mr-1.5 sm:-mr-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer text-left"
            aria-label="Open My Profile"
          >
            {profilePicture ? (
              <img
                src={profilePicture}
                alt={firstName}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-blue-100 shrink-0"
              />
            ) : (
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center font-semibold text-xs border border-blue-100 shrink-0">
                {initial}
              </div>
            )}
            <div className="text-left min-w-0">
              <span className="text-xs sm:text-sm font-bold text-slate-900 block leading-tight max-w-[90px] sm:max-w-[160px] truncate">
                {firstName}
              </span>
              <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 block leading-tight">
                Employee
              </span>
            </div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 group-hover:text-slate-600 transition-colors shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>
      </header>
    );
  }

  return (
    <div className="bg-white border border-[#E2E8F0] shadow-sm rounded-2xl p-5 md:px-8 md:py-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center font-bold text-lg shadow-sm border border-blue-200/50">
          {props.data?.firstName ? props.data.firstName[0].toUpperCase() : "A"}
        </div>
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
            Welcome back
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1E293B] mt-0.5">
            Hello, <span className="text-[#2563EB]">{props.data?.firstName ? props.data.firstName : "Admin"} 👋</span>
          </h1>
        </div>
      </div>
      <button
        onClick={logOutUser}
        className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium px-5 py-2.5 rounded-xl shadow-sm hover:shadow transition-all duration-200 cursor-pointer active:scale-95"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
        Log Out
      </button>
    </div>
  );
};

export default Header;
