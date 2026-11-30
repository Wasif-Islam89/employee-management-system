import React, { useContext, useState } from "react";
import Header from "../other/Header";
import TaskListNumber from "../other/TaskListNumber";
import TaskList from "../TaskList/TaskList";
import EmployeeProfile from "./EmployeeProfile";
import EmployeeHistory from "./EmployeeHistory";
import { AuthContext } from "../../context/AuthProvider";
import { getLocalStorage } from "../../utils/localStorage";
import {
  addPrivateNotification,
} from "../../utils/notifications";

const NAV_ITEMS = [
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
    id: "my-tasks",
    label: "My Tasks",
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
    id: "new",
    label: "New Tasks",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-[19px] h-[19px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="12" y1="10" x2="12" y2="16" />
        <line x1="9" y1="13" x2="15" y2="13" />
      </svg>
    ),
  },
  {
    id: "accepted",
    label: "Accepted Tasks",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-[19px] h-[19px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="m9 14 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: "completed",
    label: "Completed Tasks",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-[19px] h-[19px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    id: "failed",
    label: "Failed Tasks",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-[19px] h-[19px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
  },
  {
    id: "my-history",
    label: "My History",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-[19px] h-[19px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l4 2" />
      </svg>
    ),
  },
];

const computeTaskNumbers = (tasks = []) => ({
  newTask: tasks.filter((t) => t.newTask).length,
  active: tasks.filter((t) => t.active).length,
  completed: tasks.filter((t) => t.completed).length,
  failed: tasks.filter((t) => t.failed).length,
});

const formatHistoryDate = (dateObj) =>
  dateObj.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatHistoryTime = (dateObj) =>
  dateObj.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

const formatIsoDate = (dateObj) => {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const day = String(dateObj.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const EmployeeDasboard = (props) => {
  const [userData, setUserData] = useContext(AuthContext);
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const logOutUser = () => {
    localStorage.setItem("loggedInUser", "");
    props.changeUser("");
  };

  const handleNavClick = (id) => {
    setActiveNav(id);
    setSidebarOpen(false);
  };

  const handleTaskAction = (taskIndex, action) => {
    const storedEmployees =
      userData || JSON.parse(localStorage.getItem("employees") || "[]");

    const employeeIndex = storedEmployees.findIndex(
      (emp) => emp.Id === props.data?.Id || emp.email === props.data?.email
    );

    if (employeeIndex === -1) return;

    const targetEmployee = storedEmployees[employeeIndex];
    const tasks = targetEmployee.tasks || [];
    const targetTask = tasks[taskIndex];
    if (!targetTask) return;

    let updatedTask = null;
    let activityType = "";
    let previousStatus = "";
    let newStatus = "";
    const now = new Date();
    const nowIso = now.toISOString();

    if (action === "accept") {
      if (
        !targetTask.newTask ||
        targetTask.active ||
        targetTask.completed ||
        targetTask.failed
      ) {
        return;
      }
      previousStatus = "New";
      newStatus = "Accepted";
      activityType = "Task Accepted";
      updatedTask = {
        ...targetTask,
        newTask: false,
        active: true,
        completed: false,
        failed: false,
        acceptedAt: nowIso,
      };
    } else if (action === "complete") {
      if (!targetTask.active || targetTask.completed || targetTask.failed) {
        return;
      }
      previousStatus = "Accepted";
      newStatus = "Completed";
      activityType = "Task Completed";
      updatedTask = {
        ...targetTask,
        newTask: false,
        active: false,
        completed: true,
        failed: false,
        completedAt: nowIso,
      };
    } else if (action === "fail") {
      if (!targetTask.active || targetTask.completed || targetTask.failed) {
        return;
      }
      const confirmed = window.confirm(
        `Are you sure you want to mark "${targetTask.taskTitle}" as Failed?`
      );
      if (!confirmed) return;

      previousStatus = "Accepted";
      newStatus = "Failed";
      activityType = "Task Failed";
      updatedTask = {
        ...targetTask,
        newTask: false,
        active: false,
        completed: false,
        failed: true,
        failedAt: nowIso,
      };
    } else {
      return;
    }

    const updatedTasks = tasks.map((t, idx) =>
      idx === taskIndex ? updatedTask : t
    );

    const taskId = targetTask.id || `task-${targetEmployee.Id}-${taskIndex}`;
    const existingHistory = targetEmployee.history || [];
    const isDuplicateHistory = existingHistory.some(
      (entry) =>
        entry.taskId === taskId &&
        entry.newStatus === newStatus &&
        entry.activityType === activityType
    );

    const nextHistory = isDuplicateHistory
      ? existingHistory
      : [
          {
            id: `act-${targetEmployee.Id}-${taskId}-${newStatus}-${now.getTime()}`,
            taskId,
            taskTitle: targetTask.taskTitle,
            employeeId: targetEmployee.Id,
            activityType,
            previousStatus,
            newStatus,
            date: formatHistoryDate(now),
            isoDate: formatIsoDate(now),
            time: formatHistoryTime(now),
            timestamp: now.getTime(),
          },
          ...existingHistory,
        ];

    const updatedEmployee = {
      ...targetEmployee,
      tasks: updatedTasks,
      taskNumbers: computeTaskNumbers(updatedTasks),
      history: nextHistory,
    };

    const updatedEmployees = storedEmployees.map((emp, idx) =>
      idx === employeeIndex ? updatedEmployee : emp
    );

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
    localStorage.setItem(
      "loggedInUser",
      JSON.stringify({ role: "employee", data: updatedEmployee })
    );
    setUserData(updatedEmployees);

    const { admin } = getLocalStorage();
    const adminId = admin?.[0]?.Id || 1;
    const notifMap = {
      accept: {
        title: "Task Accepted",
        message: `${targetEmployee.firstName} has accepted the task: ${targetTask.taskTitle}.`,
        type: "task_accepted",
      },
      complete: {
        title: "Task Completed",
        message: `${targetEmployee.firstName} has completed the task: ${targetTask.taskTitle}.`,
        type: "task_completed",
      },
      fail: {
        title: "Task Failed",
        message: `${targetEmployee.firstName} has marked the task as failed: ${targetTask.taskTitle}.`,
        type: "task_failed",
      },
    };
    const notifInfo = notifMap[action];
    if (notifInfo) {
      addPrivateNotification({
        recipientId: adminId,
        recipientRole: "admin",
        title: notifInfo.title,
        message: notifInfo.message,
        type: notifInfo.type,
        taskId,
      });
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200/80">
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
            <p className="text-sm font-bold text-slate-900 leading-tight">Employee Portal</p>
            <p className="text-[11px] text-slate-500 leading-tight mt-0.5">Task Workspace</p>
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
      <nav className="flex-1 px-3 py-2.5 space-y-1.5 overflow-y-auto" aria-label="Employee navigation">
        {NAV_ITEMS.map((item) => {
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
              <span className={isActive ? "text-[#2563EB]" : "text-slate-400"}>{item.icon}</span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Logout */}
      <div className="p-3 border-t border-slate-200/80">
        <button
          type="button"
          onClick={logOutUser}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer text-left"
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
    <div className="min-h-screen w-full bg-[#F8FAFC] text-[#0F172A] flex overflow-x-hidden">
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
          <aside className="relative w-64 max-w-[80vw] h-full z-10 shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <Header
          changeUser={props.changeUser}
          data={props.data}
          onMenuClick={() => setSidebarOpen(true)}
          onProfileClick={() => setActiveNav("profile")}
          onNotificationClick={(notif) => {
            const matchedTask = (props.data?.tasks || []).find(
              (t, idx) =>
                (t.id || `task-${props.data?.Id}-${idx}`) === notif.taskId
            );
            if (matchedTask) {
              if (matchedTask.completed) handleNavClick("completed");
              else if (matchedTask.failed) handleNavClick("failed");
              else if (matchedTask.active) handleNavClick("accepted");
              else handleNavClick("new");
              return;
            }
            if (notif.type === "task_assigned") handleNavClick("new");
            else if (notif.type === "task_accepted") handleNavClick("accepted");
            else if (notif.type === "task_completed") handleNavClick("completed");
            else if (notif.type === "task_failed") handleNavClick("failed");
            else handleNavClick("my-tasks");
          }}
        />

        <main className="flex-1 min-w-0 p-3 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-5 sm:space-y-6">
          {activeNav === "profile" ? (
            <EmployeeProfile data={props.data} />
          ) : activeNav === "my-history" ? (
            <EmployeeHistory data={props.data} />
          ) : (
            <>
              {(activeNav === "dashboard" || activeNav === "my-tasks") && (
                <TaskListNumber
                  data={props.data}
                  onSelectStatus={handleNavClick}
                />
              )}
              <TaskList
                data={props.data}
                activeFilter={activeNav}
                onAcceptTask={(idx) => handleTaskAction(idx, "accept")}
                onCompleteTask={(idx) => handleTaskAction(idx, "complete")}
                onFailTask={(idx) => handleTaskAction(idx, "fail")}
              />
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default EmployeeDasboard;
