const NOTIFICATIONS_KEY = "ems_notifications";
export const NOTIFICATIONS_EVENT = "ems-notifications-updated";

export const getTimeGreeting = (date = new Date()) => {
  const hour = date.getHours();
  if (hour >= 5 && hour <= 11) return "Good Morning";
  if (hour >= 12 && hour <= 16) return "Good Afternoon";
  if (hour >= 17 && hour <= 20) return "Good Evening";
  return "Good Night";
};

const readAllNotifications = () => {
  try {
    const raw = localStorage.getItem(NOTIFICATIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeAllNotifications = (items) => {
  try {
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(NOTIFICATIONS_EVENT));
  } catch {
    // Ignore storage quota errors gracefully
  }
};

export const getNotificationsForUser = (recipientRole, recipientId) => {
  if (!recipientRole || recipientId === undefined || recipientId === null) {
    return [];
  }
  return readAllNotifications().filter(
    (item) =>
      item.recipientRole === recipientRole &&
      String(item.recipientId) === String(recipientId)
  );
};

export const addPrivateNotification = ({
  recipientId,
  recipientRole,
  title,
  message,
  type,
  taskId = null,
}) => {
  if (!recipientRole || recipientId === undefined || recipientId === null) {
    return null;
  }

  const all = readAllNotifications();
  const isDuplicate = all.some(
    (item) =>
      item.recipientRole === recipientRole &&
      String(item.recipientId) === String(recipientId) &&
      item.type === type &&
      taskId !== null &&
      item.taskId === taskId
  );

  if (isDuplicate) {
    return null;
  }

  const now = new Date();
  const createdDate = now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const createdTime = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const newNotification = {
    id: `notif-${recipientRole}-${recipientId}-${type}-${taskId || "general"}-${now.getTime()}`,
    recipientId,
    recipientRole,
    title,
    message,
    type,
    taskId,
    createdDate,
    createdTime,
    timestamp: now.getTime(),
    read: false,
  };

  writeAllNotifications([newNotification, ...all]);
  return newNotification;
};

export const markNotificationAsRead = (
  notificationId,
  recipientRole,
  recipientId
) => {
  const all = readAllNotifications();
  let changed = false;

  const updated = all.map((item) => {
    if (
      item.id === notificationId &&
      item.recipientRole === recipientRole &&
      String(item.recipientId) === String(recipientId) &&
      !item.read
    ) {
      changed = true;
      return { ...item, read: true };
    }
    return item;
  });

  if (changed) {
    writeAllNotifications(updated);
  }
};

export const markAllNotificationsAsRead = (recipientRole, recipientId) => {
  const all = readAllNotifications();
  let changed = false;

  const updated = all.map((item) => {
    if (
      item.recipientRole === recipientRole &&
      String(item.recipientId) === String(recipientId) &&
      !item.read
    ) {
      changed = true;
      return { ...item, read: true };
    }
    return item;
  });

  if (changed) {
    writeAllNotifications(updated);
  }
};

export const checkAndNotifyOverdueTasks = (employees = [], adminId = 1) => {
  if (!Array.isArray(employees) || employees.length === 0) return;

  const now = new Date();

  employees.forEach((emp) => {
    (emp.tasks || []).forEach((task, idx) => {
      if (task.completed || task.failed) return;
      if (!task.newTask && !task.active) return;
      if (!task.taskDate) return;

      const deadline = new Date(`${task.taskDate}T23:59:59.999`);
      if (Number.isNaN(deadline.getTime()) || now <= deadline) return;

      const taskId = task.id || `task-${emp.Id}-${idx}`;
      const formattedDueDate = deadline.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      const message = `${task.taskTitle} assigned to ${emp.firstName} is overdue.\nDue Date: ${formattedDueDate}`;

      addPrivateNotification({
        recipientId: emp.Id,
        recipientRole: "employee",
        title: "Task Overdue",
        message,
        type: "task_overdue",
        taskId,
      });

      addPrivateNotification({
        recipientId: adminId,
        recipientRole: "admin",
        title: "Task Overdue",
        message,
        type: "task_overdue",
        taskId,
      });
    });
  });
};
