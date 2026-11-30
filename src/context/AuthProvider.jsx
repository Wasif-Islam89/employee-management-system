import React, { createContext, useEffect, useState } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/localStorage";
import { checkAndNotifyOverdueTasks } from "../utils/notifications";

export const AuthContext = createContext();
const getInitialEmployees = () => {
  const existingEmployees = localStorage.getItem("employees");
  if (!existingEmployees) {
    setLocalStorage();
  }
  const { employees } = getLocalStorage();
  return employees || [];
};

const AuthProvider = ({ children }) => {
  //localStorage.clear();
  const [userData, setUserData] = useState(getInitialEmployees);

  useEffect(() => {
    const syncEmployees = () => {
      const { employees, admin } = getLocalStorage();
      if (employees) {
        setUserData(employees);
        checkAndNotifyOverdueTasks(employees, admin?.[0]?.Id || 1);
      }
    };

    syncEmployees();
    window.addEventListener("storage", syncEmployees);
    return () => window.removeEventListener("storage", syncEmployees);
  }, []);

  return (
    <div>
      <AuthContext.Provider value={[userData, setUserData]}>
        {children}
      </AuthContext.Provider>
    </div>
  );
};

export default AuthProvider;
