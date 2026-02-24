// src/admin/AdminLayout.jsx
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import "./AdminLayout.css";

const NAV_ITEMS = [
  {
    group: "Overview",
    links: [
      { to: "/admin/dashboard", label: "Dashboard", icon: "⊞" },
    ],
  },
  {
    group: "Content",
    links: [
      { to: "/admin/hotels/add",       label: "Hotels",       icon: "🏨" },
      { to: "/admin/destinations", label: "Destinations",  icon: "🗺️" },
      { to: "/admin/landmarks",    label: "Landmarks",     icon: "🏛️" },
    ],
  },
  {
    group: "Administration",
    links: [
      { to: "/admin/admins",       label: "Manage Admins", icon: "🛡️" },
      { to: "/admin/admins/new",   label: "Add Admin",     icon: "➕" },
    ],
  },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  const isActive = (to) => location.pathname === to;

  return (
    <div className={`al-shell ${collapsed ? "al-shell--collapsed" : ""} ${mobileOpen ? "al-shell--mobile-open" : ""}`}>

      {/* Mobile overlay */}
      <div className="al-overlay" onClick={() => setMobileOpen(false)} />

      {/* Sidebar */}
      <aside className="al-sidebar">
        {/* Brand */}
    

        {/* Profile */}
        {!collapsed && (
          <div className="al-profile">
            <div className="al-avatar">{user?.name?.[0]?.toUpperCase() || "A"}</div>
            <div className="al-profile-info">
              <strong>{user?.name || "Admin"}</strong>
              <span>{user?.email || ""}</span>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="al-nav">
          {NAV_ITEMS.map((group) => (
            <div className="al-nav-group" key={group.group}>
              {!collapsed && <p className="al-nav-label">{group.group}</p>}
              {group.links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`al-nav-link ${isActive(link.to) ? "al-nav-link--active" : ""}`}
                  title={collapsed ? link.label : ""}
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="al-nav-icon">{link.icon}</span>
                  {!collapsed && <span className="al-nav-text">{link.label}</span>}
                  {!collapsed && isActive(link.to) && <span className="al-nav-dot" />}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        {/* Logout */}
        <div className="al-sidebar-footer">
          <button className="al-logout" onClick={handleLogout} title="Logout">
            <span className="al-nav-icon">🚪</span>
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="al-body">
        {/* Mobile toggle (no topbar, just floating button) */}
        <button className="al-mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
          ☰
        </button>

        {/* Page content */}
        <main className="al-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}