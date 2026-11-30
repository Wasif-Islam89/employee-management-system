import React from "react";

const TaskListNumber = ({ data, onSelectStatus }) => {
  const newCount = (data.tasks || []).filter((t) => t.newTask).length;
  const completedCount = (data.tasks || []).filter((t) => t.completed).length;
  const acceptedCount = (data.tasks || []).filter((t) => t.active).length;
  const failedCount = (data.tasks || []).filter((t) => t.failed).length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
      <div
        onClick={() => onSelectStatus && onSelectStatus("new")}
        className={`p-5 bg-white border border-slate-200/80 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4 ${
          onSelectStatus ? "cursor-pointer hover:border-blue-200 transition-colors" : ""
        }`}
      >
        <div>
          <h3 className="text-xs font-medium text-slate-500">New Tasks</h3>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">{newCount}</h2>
        </div>
        <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
          </svg>
        </div>
      </div>

      <div
        onClick={() => onSelectStatus && onSelectStatus("completed")}
        className={`p-5 bg-white border border-slate-200/80 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4 ${
          onSelectStatus ? "cursor-pointer hover:border-emerald-200 transition-colors" : ""
        }`}
      >
        <div>
          <h3 className="text-xs font-medium text-slate-500">Completed Tasks</h3>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">{completedCount}</h2>
        </div>
        <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
      </div>

      <div
        onClick={() => onSelectStatus && onSelectStatus("accepted")}
        className={`p-5 bg-white border border-slate-200/80 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4 ${
          onSelectStatus ? "cursor-pointer hover:border-amber-200 transition-colors" : ""
        }`}
      >
        <div>
          <h3 className="text-xs font-medium text-slate-500">Accepted Tasks</h3>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">{acceptedCount}</h2>
        </div>
        <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
            <rect x="9" y="3" width="6" height="4" rx="1" />
            <path d="m9 14 2 2 4-4" />
          </svg>
        </div>
      </div>

      <div
        onClick={() => onSelectStatus && onSelectStatus("failed")}
        className={`p-5 bg-white border border-slate-200/80 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4 ${
          onSelectStatus ? "cursor-pointer hover:border-rose-200 transition-colors" : ""
        }`}
      >
        <div>
          <h3 className="text-xs font-medium text-slate-500">Failed Tasks</h3>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">{failedCount}</h2>
        </div>
        <div className="w-10 h-10 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default TaskListNumber;
