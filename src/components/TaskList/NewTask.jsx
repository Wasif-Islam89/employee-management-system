import React from "react";

const NewTask = ({ data, onAccept }) => {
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
        <button
          type="button"
          onClick={onAccept}
          className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium py-2.5 px-4 rounded-lg text-xs transition-colors cursor-pointer text-center active:scale-[0.99]"
        >
          Accept Task
        </button>
      </div>
    </div>
  );
};

export default NewTask;
