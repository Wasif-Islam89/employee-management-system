import React, { useState } from "react";

const STATUS_STYLES = {
  New: "bg-[#DBEAFE] text-[#2563EB]",
  Accepted: "bg-[#2563EB] text-white",
  Completed: "bg-emerald-50 text-emerald-700",
  Failed: "bg-rose-50 text-rose-700",
};

const EmployeeHistory = ({ data }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [activityFilter, setActivityFilter] = useState("ALL");

  const history = data?.history || [];

  const totalActivities = history.length;
  const completedActivities = history.filter(
    (item) => item.newStatus === "Completed"
  ).length;
  const failedActivities = history.filter(
    (item) => item.newStatus === "Failed"
  ).length;

  const filteredHistory = history.filter((row) => {
    const matchesSearch =
      !searchQuery.trim() ||
      row.taskTitle.toLowerCase().includes(searchQuery.trim().toLowerCase());
    const matchesDate = !dateFilter || row.isoDate === dateFilter;
    const matchesActivity =
      activityFilter === "ALL" || row.activityType === activityFilter;
    return matchesSearch && matchesDate && matchesActivity;
  });

  return (
    <div className="space-y-5">
      {/* Page Heading */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          My History
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Track your task activities and review your previous work.
        </p>
      </div>

      {/* Three Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5">
        <div className="p-5 bg-white border border-slate-200/80 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Total Activities
            </p>
            <p className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
              {totalActivities}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
              <path d="M12 7v5l4 2" />
            </svg>
          </div>
        </div>

        <div className="p-5 bg-white border border-slate-200/80 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Completed Activities
            </p>
            <p className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
              {completedActivities}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
        </div>

        <div className="p-5 bg-white border border-slate-200/80 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Failed Activities
            </p>
            <p className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
              {failedActivities}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white border border-slate-200/80 rounded-xl p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search task history..."
            className="w-full pl-9 pr-3 py-2 text-xs text-slate-700 placeholder:text-slate-400 border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-[#2563EB]"
          />
        </div>

        <div className="relative flex items-center w-full sm:w-auto shrink-0">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            aria-label="Filter by date"
            className="w-full sm:w-auto px-3 py-2 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 focus:outline-none focus:border-[#2563EB] cursor-pointer"
          />
          {dateFilter && (
            <button
              type="button"
              onClick={() => setDateFilter("")}
              className="ml-1.5 text-[11px] text-slate-400 hover:text-slate-600 cursor-pointer shrink-0"
              title="Clear date filter"
            >
              ✕
            </button>
          )}
        </div>

        <select
          value={activityFilter}
          onChange={(e) => setActivityFilter(e.target.value)}
          aria-label="Filter by activity type"
          className="w-full sm:w-auto px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 focus:outline-none focus:border-[#2563EB] shrink-0 cursor-pointer"
        >
          <option value="ALL">All Activities</option>
          <option value="Task Assigned">Task Assigned</option>
          <option value="Task Accepted">Task Accepted</option>
          <option value="Task Completed">Task Completed</option>
          <option value="Task Failed">Task Failed</option>
        </select>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white border border-slate-200/80 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden min-w-0">
        <div className="px-4 sm:px-6 py-4 flex items-center justify-between gap-2 border-b border-slate-100">
          <h2 className="text-sm font-bold text-slate-900">Recent Activity</h2>
          <span className="text-xs text-slate-500 shrink-0">
            Showing {filteredHistory.length}{" "}
            {filteredHistory.length === 1 ? "entry" : "entries"}
          </span>
        </div>

        {filteredHistory.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            {history.length === 0
              ? "No task activities recorded yet. Accept, complete, or fail a task to see your activity history."
              : "No matching activity records found."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-slate-50/70 border-b border-slate-100">
                  <th className="px-6 py-3 text-[11px] font-semibold text-slate-500">
                    Task Name
                  </th>
                  <th className="px-6 py-3 text-[11px] font-semibold text-slate-500">
                    Activity
                  </th>
                  <th className="px-6 py-3 text-[11px] font-semibold text-slate-500">
                    Date
                  </th>
                  <th className="px-6 py-3 text-[11px] font-semibold text-slate-500">
                    Time
                  </th>
                  <th className="px-6 py-3 text-[11px] font-semibold text-slate-500">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredHistory.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="px-6 py-4 text-xs font-semibold text-slate-900">
                      {row.taskTitle}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500">
                      {row.activityType}
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-slate-500 tabular-nums">
                      {row.date}
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-slate-500 tabular-nums">
                      {row.time}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          STATUS_STYLES[row.newStatus] ||
                          "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {row.newStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeHistory;
