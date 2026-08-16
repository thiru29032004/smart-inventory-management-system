import { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import "./AppLayout.css";

const PAGE_TITLES = {
  "/dashboard": "Dashboard",
  "/products": "Products",
  "/categories": "Categories",
  "/suppliers": "Suppliers",
  "/purchases": "Purchases",
  "/sales": "Sales",
  "/inventory": "Inventory",
  "/reports": "Reports",
  "/users": "Users",
  "/settings": "Settings",
};

function pageTitleFor(pathname) {
  const match = Object.keys(PAGE_TITLES).find((p) => pathname.startsWith(p));
  return match ? PAGE_TITLES[match] : "StockPilot";
}

export default function AppLayout({ user, onLogout }) {
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem("sp_sidebar_collapsed") === "true"
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("sp_sidebar_collapsed", String(collapsed));
  }, [collapsed]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <div className="app-shell">
      <div
        className={`sidebar-scrim${mobileOpen ? " is-visible" : ""}`}
        onClick={() => setMobileOpen(false)}
      />
      <div className={mobileOpen ? "sidebar-mobile-wrap is-open" : "sidebar-mobile-wrap"}>
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((c) => !c)}
          user={user}
          onLogout={handleLogout}
        />
      </div>

      <div className="app-main">
        <Topbar
          title={pageTitleFor(location.pathname)}
          onMenuClick={() => setMobileOpen((o) => !o)}
        />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
