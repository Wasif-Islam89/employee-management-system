# 💼 Employee Management System (EMS)

A modern, responsive Employee Management System built with **React 19**, **Vite**, and **Tailwind CSS v4**. It provides role-based **Admin** and **Employee** portals with persistent task workflows, activity history tracking, editable profiles with compressed avatar uploads, personalized time-based greetings, and a private recipient-isolated notification system backed by Context API and `localStorage`.

---

## ✨ Key Features

### 🔐 1. Role-Based Authentication & Persistence
- **Dual Portal Access**: Single login portal authenticates both Administrators and Employees.
- **Session & Data Persistence**: Persists `employees`, `admin`, `loggedInUser`, and `ems_notifications` in `localStorage` with cross-tab `storage` event synchronization.
- **Preloaded Demo Credentials**:
  - Admin: `admin@me.com` | Password: `123`
  - Employees: `employee1@example.com` through `employee5@example.com` | Password: `123`

### 👑 2. Admin Portal
- **Personalized Top Header**: Displays time-based greeting (`Good Morning / Afternoon / Evening / Night, <Name>!`), private notification bell with unread count, and clickable Admin profile summary.
- **Sidebar & Mobile Drawer**: Fixed desktop sidebar (`Dashboard`, `Employees`, `All Tasks`, `Create Task`, `Task History`, and `Logout`) with a collapsible mobile drawer.
- **Admin Dashboard Overview**:
  - Four live statistics cards: `Total Employees`, `Total Tasks`, `Completed Tasks`, and `Pending Tasks`.
  - Four `Task Overview` status cards (`New Tasks`, `Accepted Tasks`, `Completed Tasks`, `Failed Tasks`).
  - `Recent Tasks` table (latest 5 tasks with due date, priority/category, and status badges).
  - `Employees Overview` table with quick navigation to `Employees Management`.
- **Create Task (`CreateTask.jsx`)**: Two-column task assignment form that saves tasks to `localStorage`, updates `AuthContext`, records `"Task Assigned"` in the employee's history, and sends a private notification to the assigned employee.
- **Task History**: Aggregated activity log across all employees.
- **Admin My Profile (`AdminProfile.jsx`)**:
  - Editable Personal Information (`Full Name`, `Email Address`, `Phone Number`, `Date of Birth`, `Gender`, `Address`) and compressed profile picture upload (`≤ 5 MB`, resized via `<canvas>`).
  - Read-only `Admin Information` and `Account Information` sections with `Administrator` role badge.

### 👨‍💻 3. Employee Portal
- **Personalized Top Header**: Displays time-based greeting, private notification bell with unread badge, and clickable Employee profile summary.
- **Sidebar & Mobile Drawer**: Navigation tabs for `Dashboard`, `My Tasks`, `New Tasks`, `Accepted Tasks`, `Completed Tasks`, `Failed Tasks`, `My History`, and `Logout`.
- **Live Task Workflow & Synchronization**:
  - Four clickable statistics cards (`New Tasks`, `Completed Tasks`, `Accepted Tasks`, `Failed Tasks`) synced directly with `data.tasks`.
  - Responsive 3-column task grid (`TaskList.jsx`) with working actions:
    - **New Tasks**: `Accept Task` moves the task to `Accepted Tasks`.
    - **Accepted Tasks**: `Mark as Completed` or `Mark as Failed` (with confirmation prompt).
    - **Completed / Failed Tasks**: Read-only status views preserving task details.
  - All status updates immediately sync `taskNumbers`, `localStorage`, `AuthContext`, `My History`, and Admin notifications.
- **My History (`EmployeeHistory.jsx`)**:
  - Real per-employee activity tracking (`Task Assigned`, `Task Accepted`, `Task Completed`, `Task Failed`) with dynamic summary cards (`Total Activities`, `Completed Activities`, `Failed Activities`).
  - Working search by task title, date filter, activity type dropdown, and empty states.
- **Employee My Profile (`EmployeeProfile.jsx`)**:
  - Editable Personal Information (`Full Name`, `Phone Number`, `Date of Birth`, `Gender`, `Address`) and compressed profile picture upload with initials fallback.
  - Read-only `Employment Information` and `Account Information` sections with `Employee` role badge.

### 🔔 4. Private Notification System
- **Recipient Isolation**: Notifications are stored in `ems_notifications` and filtered strictly by `recipientRole` and `recipientId`.
- **Event Triggers**:
  - **Admin → Employee**: `New Task Assigned` with task title, due date, and short description preview.
  - **Employee → Admin**: `Task Accepted`, `Task Completed`, and `Task Failed` notifications.
  - **Automatic Overdue Detection**: Checks incomplete (`New` / `Accepted`) tasks past their `taskDate` deadline on load/refresh and notifies both Admin and the assigned Employee without duplicate alerts or changing task status.
- **Dropdown Controls**: Unread count badge, `Mark as read`, `Mark all as read`, click-to-navigate to the relevant task view, and cross-tab synchronization.

### 📱 5. Responsive Design (`300px` – `1920px`)
- Fluid layouts tested across small mobile (`300px–430px`), tablet (`768px`), laptop (`1024px`), and desktop (`1280px–1920px`) with collapsible drawers, `min-w-0` overflow guards, and contained horizontal table scrolling.

---

## 🎨 Design & Color System (Blue & White Theme)

| Token | Hex Code | Role in Interface |
|---|---|---|
| Primary Blue | `#2563EB` | Primary buttons, active badges, key accents |
| Dark Blue | `#1D4ED8` | Button hover states, deep interactive elements |
| Light Blue | `#DBEAFE` / `#EFF6FF` | Badge backgrounds, avatar pills, active sidebar states |
| Main Background | `#F1F5F9` / `#F8FAFC` | Slate background providing comfortable contrast |
| Cards & Panels | `#FFFFFF` | Elevated white surfaces, forms, and cards |
| Main Text | `#1E293B` | High-contrast dark slate for headings & primary copy |
| Secondary Text | `#64748B` | Subtle slate for descriptions, timestamps & labels |
| Borders & Dividers | `#E2E8F0` | Clean, subtle borders and section separators |

---

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **State Management**: React Context API (`AuthProvider`), React Hooks (`useState`, `useEffect`, `useContext`, `useRef`)
- **Storage**: Browser `localStorage` (`employees`, `admin`, `loggedInUser`, `ems_notifications`)

---

## 📂 Project Structure

```text
employee-management-system/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── Auth/
│   │   │   └── Login.jsx               # Role-based login portal
│   │   ├── Dashboard/
│   │   │   ├── AdminDashboard.jsx      # Admin portal, sidebar, overview & history
│   │   │   ├── AdminProfile.jsx        # Editable Admin profile & read-only role info
│   │   │   ├── EmployeeDasboard.jsx    # Employee portal, sidebar & task workflow
│   │   │   ├── EmployeeHistory.jsx     # Employee activity history with search & filters
│   │   │   └── EmployeeProfile.jsx     # Editable Employee profile & read-only job info
│   │   ├── TaskList/
│   │   │   ├── TaskList.jsx            # Responsive task grid & status filtering
│   │   │   ├── NewTask.jsx             # New task card with Accept Task action
│   │   │   ├── AcceptTask.jsx          # Accepted task card with Complete/Fail actions
│   │   │   ├── CompleteTask.jsx        # Completed task card
│   │   │   └── FailedTask.jsx          # Failed task card
│   │   └── other/
│   │       ├── Header.jsx              # Employee header & Admin fallback header
│   │       ├── NotificationBell.jsx    # Private notification bell & dropdown panel
│   │       ├── CreateTask.jsx          # Admin task creation & assignment form
│   │       ├── AllTask.jsx             # Team-wide task overview table
│   │       └── TaskListNumber.jsx      # 4-column task statistics cards
│   ├── context/
│   │   └── AuthProvider.jsx            # Global auth/employee state & overdue check
│   ├── utils/
│   │   ├── localStorage.jsx            # Initial employee/admin seed & storage helpers
│   │   └── notifications.js            # Time greeting, private notifications & overdue logic
│   ├── App.css
│   ├── App.jsx                         # Root role-based router & session hydration
│   ├── index.css                       # Tailwind v4 imports & custom scrollbars
│   └── main.jsx                        # Application entry point
├── eslint.config.js
├── index.html                          # HTML template with Google Inter font
├── package.json                        # Project dependencies and scripts
├── README.md                           # Project documentation
└── vite.config.js                      # Vite & Tailwind configuration
```

## 🔑 Login Credentials

| Role | Email | Password |
|---|---|---|
| Admin | `admin@me.com` | `123` |
| Employee 1 | `employee1@example.com` | `123` |
| Employee 2 | `employee2@example.com` | `123` |
| Employee 3 | `employee3@example.com` | `123` |
| Employee 4 | `employee4@example.com` | `123` |
| Employee 5 | `employee5@example.com` | `123` |

---

