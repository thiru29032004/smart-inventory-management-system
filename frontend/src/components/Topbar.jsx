import { Search, Bell, Menu } from "lucide-react";
import "./Topbar.css";

export default function Topbar({ title, onMenuClick }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="topbar-menu-btn"
          onClick={onMenuClick}
          aria-label="Toggle menu"
        >
          <Menu size={18} />
        </button>
        <h1 className="topbar-title">{title}</h1>
      </div>

      <div className="topbar-right">
        <div className="topbar-search">
          <Search size={15} />
          <input type="search" placeholder="Search..." aria-label="Search" />
        </div>
        <button className="topbar-icon-btn" aria-label="Notifications">
          <Bell size={17} />
        </button>
      </div>
    </header>
  );
}
