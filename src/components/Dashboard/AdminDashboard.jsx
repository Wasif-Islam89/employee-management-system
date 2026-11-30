import React, { useContext, useState } from "react";
import CreateTask from "../other/CreateTask";
import AllTask from "../other/AllTask";
import AdminProfile from "./AdminProfile";
import NotificationBell from "../other/NotificationBell";
import { AuthContext } from "../../context/AuthProvider";
import { getLocalStorage } from "../../utils/localStorage";
import { getTimeGreeting } from "../../utils/notifications";

const ADMIN_NAV_ITEMS = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-[19px] h-[19px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: "employees",
    label: "Employees",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-[19px] h-[19px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: "all-tasks",
    label: "All Tasks",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-[19px] h-[19px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3.01" y2="6" />
        <line x1="3" y1="12" x2="3.01" y2="12" />
        <line x1="3" y1="18" x2="3.01" y2="18" />
      </svg>
    ),
  },
  {
    id: "create-task",
    label: "Create Task",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-[19px] h-[19px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="12" y1="10" x2="12" y2="16" />
        <line x1="9" y1="13" x2="15" y2="13" />
      </svg>
    ),
  },
  {
    id: "task-history",
    label: "Task History",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-[19px] h-[19px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l4 2" />
      </svg>
    ),
  },
];

const STATUS_BADGES = {
  New: "bg-[#DBEAFE] text-[#2563EB]",
  Accepted: "bg-[#2563EB] text-white",
  Completed: "bg-emerald-50 text-emerald-700",
  Failed: "bg-rose-50 text-rose-700",
};

const getTaskStatus = (task) => {
  if (task.completed) return "Completed";
  if (task.failed) return "Failed";
  if (task.active) return "Accepted";
  return "New";
};

const PAGE_TITLES = {
  dashboard: "Admin Dashboard",
  employees: "Employees Management",
  "all-tasks": "All Tasks",
  "create-task": "Create Task",
  "task-history": "Task History",
  profile: "My Profile",
};

const AdminDashboard = (props) => {
  const [userData] = useContext(AuthContext);
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminRecord, setAdminRecord] = useState(() => {
    const { admin } = getLocalStorage();
    return admin?.[0] || {};
  });

  const employees = userData || [];
  const loggedInSession = (() => {
    try {
      return JSON.parse(localStorage.getItem("loggedInUser") || "{}");
    } catch {
      return {};
    }
  })();
  const adminName =
    loggedInSession?.data?.firstName ||
    adminRecord.firstName ||
    adminRecord.name ||
    adminRecord.email ||
    "Administrator";
  const adminInitial = adminName.trim().charAt(0).toUpperCase() || "A";
  const adminAvatar = adminRecord.profilePicture || "";
  const hasUnreadNotifications = (adminRecord.notifications || []).some(
    (n) => !n.read
  );

  const logOutUser = () => {
    localStorage.setItem("loggedInUser", "");
    props.changeUser("");
  };

  const handleNavClick = (id) => {
    setActiveNav(id);
    setSidebarOpen(false);
  };

  const allTasks = employees.flatMap((emp) =>
    (emp.tasks || []).map((task, idx) => ({
      ...task,
      employeeId: emp.Id,
      employeeName: emp.firstName,
      statusLabel: getTaskStatus(task),
      key: `${emp.Id}-${idx}`,
    }))
  );

  const totalEmployees = employees.length;
  const totalTasks = allTasks.length;
  const newTasksCount = allTasks.filter((t) => t.newTask).length;
  const acceptedTasksCount = allTasks.filter((t) => t.active).length;
  const completedTasksCount = allTasks.filter((t) => t.completed).length;
  const failedTasksCount = allTasks.filter((t) => t.failed).length;
  const pendingTasksCount = newTasksCount + acceptedTasksCount;

  const recentTasks = [...allTasks]
    .sort((a, b) => (b.taskDate || "").localeCompare(a.taskDate || ""))
    .slice(0, 5);

  const allHistory = employees
    .flatMap((emp) =>
      (emp.history || []).map((entry) => ({
        ...entry,
        employeeName: emp.firstName,
      }))
    )
    .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#E2E8F0]">
      {/* Brand */}
      <div className="px-5 py-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#2563EB] text-white flex items-center justify-center shrink-0 shadow-xs">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-bold text-[#1E293B] leading-tight">
              Admin Portal
            </p>
            <p className="text-[11px] text-[#64748B] leading-tight mt-0.5">
              Task Workspace
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
          aria-label="Close sidebar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2.5 space-y-1.5 overflow-y-auto" aria-label="Admin navigation">
        {ADMIN_NAV_ITEMS.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-lg text-[15px] leading-snug transition-colors cursor-pointer text-left ${
                isActive
                  ? "bg-[#EFF6FF] text-[#2563EB] font-semibold"
                  : "text-[#64748B] hover:bg-slate-50 hover:text-[#1E293B] font-medium"
              }`}
            >
              <span className={isActive ? "text-[#2563EB]" : "text-slate-400"}>
                {item.icon}
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Logout */}
      <div className="p-3 border-t border-[#E2E8F0]">
        <button
          type="button"
          onClick={logOutUser}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium text-[#64748B] hover:bg-slate-50 hover:text-[#1E293B] transition-colors cursor-pointer text-left"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-[#F1F5F9] text-[#1E293B] flex overflow-x-hidden">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Collapsible Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-64 max-w-[82vw] h-full z-10 shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-white border-b border-[#E2E8F0] px-3 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 sm:p-2 -ml-1.5 sm:-ml-2 rounded-lg text-[#64748B] hover:bg-slate-100 hover:text-[#1E293B] transition-colors cursor-pointer shrink-0"
              aria-label="Open navigation menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <h1 className="text-base sm:text-xl lg:text-[26px] font-bold text-[#1E293B] tracking-tight truncate leading-tight">
              {getTimeGreeting()}, {adminName}!
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <NotificationBell
              recipientRole="admin"
              recipientId={adminRecord.Id || 1}
              onNotificationClick={(notif) =>
                handleNavClick(
                  notif.type === "task_overdue" ? "all-tasks" : "task-history"
                )
              }
            />

            <button
              type="button"
              onClick={() => handleNavClick("profile")}
              className="group flex items-center gap-2 sm:gap-3 shrink-0 px-1.5 sm:px-2.5 py-1.5 -mr-1.5 sm:-mr-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer text-left"
              aria-label="Open Admin Profile"
            >
              {adminAvatar ? (
                <img
                  src={adminAvatar}
                  alt={adminName}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-blue-100 shrink-0"
                />
              ) : (
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center font-semibold text-xs border border-blue-100 shrink-0">
                  {adminInitial}
                </div>
              )}
              <div className="text-left min-w-0">
                <span className="text-xs sm:text-sm font-bold text-[#1E293B] block leading-tight max-w-[90px] sm:max-w-[160px] truncate">
                  {adminName}
                </span>
                <span className="text-[10px] sm:text-[11px] font-medium text-[#64748B] block leading-tight">
                  Administrator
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

        {/* Main Workspace */}
        <main className="flex-1 min-w-0 p-3 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-5 sm:space-y-6">
          {activeNav === "profile" ? (
            <AdminProfile
              adminData={adminRecord}
              onAdminUpdate={(updated) => setAdminRecord(updated)}
            />
          ) : activeNav === "create-task" ? (
            <CreateTask />
          ) : activeNav === "employees" ? (
            <div className="space-y-5">
              <p className="text-xs text-[#64748B]">
                Overview of all registered employees and their task distribution.
              </p>

              <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden min-w-0">
                <div className="px-4 sm:px-6 py-4 flex items-center justify-between gap-2 border-b border-slate-100">
                  <h3 className="text-sm font-bold text-[#1E293B]">
                    Employees Overview
                  </h3>
                  <span className="text-xs text-[#64748B]">
                    {totalEmployees} Employees
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[640px]">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-100">
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Employee Name</th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Employee ID</th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Department</th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Designation</th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Employment Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {employees.map((emp) => (
                        <tr key={emp.Id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              {emp.profilePicture ? (
                                <img
                                  src={emp.profilePicture}
                                  alt={emp.firstName}
                                  className="w-8 h-8 rounded-full object-cover border border-blue-100 shrink-0"
                                />
                              ) : (
                                <div className="w-8 h-8 rounded-full bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center font-semibold text-xs shrink-0">
                                  {emp.firstName ? emp.firstName.slice(0, 2).toUpperCase() : "EM"}
                                </div>
                              )}
                              <div>
                                <p className="text-xs font-semibold text-[#1E293B]">{emp.firstName}</p>
                                <p className="text-[11px] text-[#64748B]">{emp.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-xs font-mono text-[#64748B]">
                            EMP-{emp.Id}
                          </td>
                          <td className="px-6 py-4 text-xs text-[#64748B]">
                            {emp.department || "Not assigned"}
                          </td>
                          <td className="px-6 py-4 text-xs text-[#64748B]">
                            {emp.designation || "Employee"}
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700">
                              {emp.employmentStatus || "Full-Time"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <AllTask />
            </div>
          ) : activeNav === "all-tasks" ? (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#1E293B] tracking-tight">
                    All Tasks
                  </h2>
                  <p className="text-xs text-[#64748B] mt-1">
                    All tasks assigned across employees.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavClick("create-task")}
                  className="inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors cursor-pointer self-start sm:self-auto"
                >
                  Create Task
                </button>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden min-w-0">
                <div className="px-4 sm:px-6 py-4 flex items-center justify-between gap-2 border-b border-slate-100">
                  <h3 className="text-sm font-bold text-[#1E293B]">All Assigned Tasks</h3>
                  <span className="text-xs text-[#64748B]">Showing {allTasks.length} tasks</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[640px]">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-100">
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Task Title</th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Assigned Employee</th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Due Date</th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Priority / Category</th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {allTasks.map((task) => (
                        <tr key={task.key} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4 text-xs font-semibold text-[#1E293B]">
                            {task.taskTitle}
                          </td>
                          <td className="px-6 py-4 text-xs text-[#64748B]">
                            {task.employeeName}
                          </td>
                          <td className="px-6 py-4 text-xs font-mono text-[#64748B]">
                            {task.taskDate}
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600">
                              {task.priority || task.category || "Normal"}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                STATUS_BADGES[task.statusLabel]
                              }`}
                            >
                              {task.statusLabel}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : activeNav === "task-history" ? (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#1E293B] tracking-tight">
                  Task History
                </h2>
                <p className="text-xs text-[#64748B] mt-1">
                  Recent task status activities recorded across all employees.
                </p>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden min-w-0">
                <div className="px-4 sm:px-6 py-4 flex items-center justify-between gap-2 border-b border-slate-100">
                  <h3 className="text-sm font-bold text-[#1E293B]">Activity Log</h3>
                  <span className="text-xs text-[#64748B]">
                    Showing {allHistory.length} {allHistory.length === 1 ? "entry" : "entries"}
                  </span>
                </div>
                {allHistory.length === 0 ? (
                  <div className="p-8 text-center text-xs text-[#64748B]">
                    No employee task activity recorded yet.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[640px]">
                      <thead>
                        <tr className="bg-slate-50/70 border-b border-slate-100">
                          <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Employee</th>
                          <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Task Name</th>
                          <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Activity</th>
                          <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Date</th>
                          <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Time</th>
                          <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {allHistory.map((row) => (
                          <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-4 text-xs font-semibold text-[#1E293B]">{row.employeeName}</td>
                            <td className="px-6 py-4 text-xs text-[#1E293B]">{row.taskTitle}</td>
                            <td className="px-6 py-4 text-xs text-[#64748B]">{row.activityType}</td>
                            <td className="px-6 py-4 text-xs font-mono text-[#64748B]">{row.date}</td>
                            <td className="px-6 py-4 text-xs font-mono text-[#64748B]">{row.time}</td>
                            <td className="px-6 py-4">
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                  STATUS_BADGES[row.newStatus] || "bg-slate-100 text-slate-700"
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
          ) : (
            /* Main Admin Dashboard Overview */
            <>
              {/* D. Four Statistics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
                <div className="p-4 sm:p-5 bg-white border border-[#E2E8F0] rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">Total Employees</p>
                    <p className="text-2xl font-bold text-[#1E293B] tracking-tight mt-1">{totalEmployees}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                </div>

                <div className="p-4 sm:p-5 bg-white border border-[#E2E8F0] rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">Total Tasks</p>
                    <p className="text-2xl font-bold text-[#1E293B] tracking-tight mt-1">{totalTasks}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-[#DBEAFE] text-[#1D4ED8] flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                    </svg>
                  </div>
                </div>

                <div className="p-4 sm:p-5 bg-white border border-[#E2E8F0] rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">Completed Tasks</p>
                    <p className="text-2xl font-bold text-[#1E293B] tracking-tight mt-1">{completedTasksCount}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                </div>

                <div className="p-4 sm:p-5 bg-white border border-[#E2E8F0] rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">Pending Tasks</p>
                    <p className="text-2xl font-bold text-[#1E293B] tracking-tight mt-1">{pendingTasksCount}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* E. Task Overview (Four Compact Status Cards) */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#1E293B]">Task Overview</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
                  <button
                    type="button"
                    onClick={() => handleNavClick("all-tasks")}
                    className="p-4 bg-white border border-[#E2E8F0] hover:border-blue-200 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-3 transition-colors cursor-pointer text-left"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#64748B]">New Tasks</p>
                      <p className="text-xl font-bold text-[#1E293B] mt-1">{newTasksCount}</p>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#DBEAFE] text-[#2563EB] shrink-0">
                      New
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavClick("all-tasks")}
                    className="p-4 bg-white border border-[#E2E8F0] hover:border-amber-200 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-3 transition-colors cursor-pointer text-left"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#64748B]">Accepted Tasks</p>
                      <p className="text-xl font-bold text-[#1E293B] mt-1">{acceptedTasksCount}</p>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 shrink-0">
                      Accepted
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavClick("all-tasks")}
                    className="p-4 bg-white border border-[#E2E8F0] hover:border-emerald-200 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-3 transition-colors cursor-pointer text-left"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#64748B]">Completed Tasks</p>
                      <p className="text-xl font-bold text-[#1E293B] mt-1">{completedTasksCount}</p>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 shrink-0">
                      Completed
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavClick("all-tasks")}
                    className="p-4 bg-white border border-[#E2E8F0] hover:border-rose-200 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-3 transition-colors cursor-pointer text-left"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#64748B]">Failed Tasks</p>
                      <p className="text-xl font-bold text-[#1E293B] mt-1">{failedTasksCount}</p>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 shrink-0">
                      Failed
                    </span>
                  </button>
                </div>
              </div>

              {/* F. Recent Tasks */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden min-w-0">
                <div className="px-4 sm:px-6 py-4 flex items-center justify-between gap-2 border-b border-slate-100">
                  <h3 className="text-sm font-bold text-[#1E293B]">Recent Tasks</h3>
                  <span className="text-xs text-[#64748B] shrink-0">
                    Showing {recentTasks.length} recent tasks
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[640px]">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-100">
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">
                          Task Title
                        </th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">
                          Assigned Employee
                        </th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">
                          Due Date
                        </th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">
                          Priority
                        </th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {recentTasks.map((task) => (
                        <tr key={task.key} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4 text-xs font-semibold text-[#1E293B]">
                            {task.taskTitle}
                          </td>
                          <td className="px-6 py-4 text-xs text-[#64748B]">
                            {task.employeeName}
                          </td>
                          <td className="px-6 py-4 text-xs font-mono text-[#64748B] tabular-nums">
                            {task.taskDate}
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600">
                              {task.priority || task.category || "Normal"}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                STATUS_BADGES[task.statusLabel]
                              }`}
                            >
                              {task.statusLabel}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* G. Employees Overview */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden min-w-0">
                <div className="px-4 sm:px-6 py-4 flex items-center justify-between gap-2 border-b border-slate-100">
                  <h3 className="text-sm font-bold text-[#1E293B]">
                    Employees Overview
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleNavClick("employees")}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors cursor-pointer shrink-0"
                  >
                    <span>View All Employees</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[640px]">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-100">
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">
                          Employee Name
                        </th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">
                          Employee ID
                        </th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">
                          Department
                        </th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">
                          Designation
                        </th>
                        <th className="px-6 py-3 text-[11px] font-semibold text-[#64748B]">
                          Employment Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {employees.map((emp) => (
                        <tr key={emp.Id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              {emp.profilePicture ? (
                                <img
                                  src={emp.profilePicture}
                                  alt={emp.firstName}
                                  className="w-8 h-8 rounded-full object-cover border border-blue-100 shrink-0"
                                />
                              ) : (
                                <div className="w-8 h-8 rounded-full bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center font-semibold text-xs shrink-0">
                                  {emp.firstName ? emp.firstName.slice(0, 2).toUpperCase() : "EM"}
                                </div>
                              )}
                              <span className="text-xs font-semibold text-[#1E293B]">
                                {emp.firstName}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-xs font-mono text-[#64748B]">
                            EMP-{emp.Id}
                          </td>
                          <td className="px-6 py-4 text-xs text-[#64748B]">
                            {emp.department || "Not assigned"}
                          </td>
                          <td className="px-6 py-4 text-xs text-[#64748B]">
                            {emp.designation || "Employee"}
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700">
                              {emp.employmentStatus || "Full-Time"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
