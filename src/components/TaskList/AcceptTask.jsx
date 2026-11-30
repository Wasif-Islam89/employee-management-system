import React from "react";

const AcceptTask = ({ data, onComplete, onFail }) => {
  return (
    <div className="w-full min-w-0 p-4 sm:p-5 bg-white border border-slate-200/80 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col justify-between min-h-[190px] sm:min-h-[210px]">
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="bg-[#EFF6FF] text-[#2563EB] text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
            {data.category}
          </span>
          <span className="text-xs font-medium text-slate-400">
            {data.taskDate}
          </span>
        </div>
        <h2 className="mt-3.5 text-[15px] font-bold text-slate-900 leading-snug break-words">{data.taskTitle}</h2>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-3 break-words">{data.taskDescription}</p>
      </div>

      <div className="flex flex-col gap-2 mt-5">
        <button
          type="button"
          onClick={onComplete}
          className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-medium py-2 px-3 text-xs rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          Mark as Completed
        </button>
        <button
          type="button"
          onClick={onFail}
          className="w-full bg-rose-50 hover:bg-rose-100 text-rose-700 font-medium py-2 px-3 text-xs rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-rose-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
          Mark as Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
