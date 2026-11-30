import { React } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
import { setLocalStorage } from "./utils/localStorage.jsx";

if (!localStorage.getItem("employees")) {
  setLocalStorage();
}

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <App />
  </AuthProvider>,
);
