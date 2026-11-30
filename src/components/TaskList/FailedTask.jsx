import React from "react";

const FailedTask = ({ data }) => {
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

      <div className="mt-5">
        <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-700 font-medium py-1.5 px-3 rounded-full text-xs">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-rose-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
          Failed
        </span>
      </div>
    </div>
  );
};

export default FailedTask;
