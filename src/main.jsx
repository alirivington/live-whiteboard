import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/base.css";
import "./styles/auth.css";
import "./styles/dashboard.css";
import "./styles/toolbar.css";
import "./styles/board.css";
import "./styles/topbar.css";
import "./styles/modal.css";
import "./styles/toast.css";
import "./styles/unlock.css";
import "./styles/responsive.css";

import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
      <AuthProvider>
    <ToastProvider>
      <App />
    </ToastProvider>
  </AuthProvider>
  </React.StrictMode>
);