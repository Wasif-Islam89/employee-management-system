import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDasboard from "./components/Dashboard/EmployeeDasboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { getLocalStorage, setLocalStorage } from "./utils/localStorage";
import { AuthContext } from "./context/AuthProvider";

const getSavedSession = () => {
  try {
    const raw = localStorage.getItem("loggedInUser");
    if (!raw) return { role: null, data: null };
    const parsed = JSON.parse(raw);
    return {
      role: parsed?.role || null,
      data: parsed?.data || null,
    };
  } catch {
    return { role: null, data: null };
  }
};

const App = () => {
  const initialSession = getSavedSession();
  const [user, setUser] = useState(initialSession.role);
  const [loggedInUserData, setLoggedInUserData] = useState(initialSession.data);
  const [userData, setUserData] = useContext(AuthContext);

  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == "123") {
      setUser("admin");
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
    } else if (userData) {
      const employee = userData.find(
        (e) => email == e.email && e.password == password,
      );
      if (employee) {
        setUser("employee");
        setLoggedInUserData(employee);
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "employee", data: employee }),
        );
      }
    } else {
      alert("Invalid Credientials");
    }
  };

  const activeEmployeeData =
    user == "employee" && userData && loggedInUserData
      ? userData.find(
          (emp) =>
            emp.Id === loggedInUserData.Id ||
            emp.email === loggedInUserData.email
        ) || loggedInUserData
      : loggedInUserData;

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user == "admin" ? (
        <AdminDashboard changeUser={setUser} />
      ) : user == "employee" ? (
        <EmployeeDasboard changeUser={setUser} data={activeEmployeeData} />
      ) : null}
    </>
  );
};

export default App;

// useEffect(() => {
//   // setLocalStorage();
//   getLocalStorage();
// });
