import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./layouts/AppLayout.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import ComingSoonPage from "./pages/ComingSoonPage.jsx";

function RequireAuth({ isAuthenticated, children }) {
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const [user, setUser] = useState(null);
  const isAuthenticated = !!localStorage.getItem("sp_token");

  function handleLogout() {
    localStorage.removeItem("sp_token");
    setUser(null);
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <LoginPage onLoginSuccess={setUser} />
          )
        }
      />

      <Route
        element={
          <RequireAuth isAuthenticated={isAuthenticated}>
            <AppLayout user={user} onLogout={handleLogout} />
          </RequireAuth>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/products" element={<ComingSoonPage moduleName="Products" />} />
        <Route path="/categories" element={<ComingSoonPage moduleName="Categories" />} />
        <Route path="/suppliers" element={<ComingSoonPage moduleName="Suppliers" />} />
        <Route path="/purchases" element={<ComingSoonPage moduleName="Purchases" />} />
        <Route path="/sales" element={<ComingSoonPage moduleName="Sales" />} />
        <Route path="/inventory" element={<ComingSoonPage moduleName="Inventory" />} />
        <Route path="/reports" element={<ComingSoonPage moduleName="Reports" />} />
        <Route path="/users" element={<ComingSoonPage moduleName="Users" />} />
        <Route path="/settings" element={<ComingSoonPage moduleName="Settings" />} />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
