import { Link, useLocation } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { navItems } from "./nav";

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Sparkles size={18} /></div>
        <div className="brand-text">
          <strong>ProjectForge</strong>
          <span>Workspace</span>
        </div>
      </div>

      <div className="workspace-label">Workspace</div>
      <nav className="side-nav" aria-label="Primary navigation">
        {navItems.map(({ label, to, icon: Icon }) => {
          const active = location.pathname === to;
          return (
            <Link key={to} to={to} className={`nav-link ${active ? "active" : ""}`} title={label}>
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-spacer" />

      <div className="sidebar-card">
        <span className="mini-dot" />
        <div>
          <strong>Team workspace</strong>
          <small>8 members active</small>
        </div>
      </div>

      <div className="profile-mini">
        <div className="avatar">MP</div>
        <div className="profile-copy"><strong>Malgu Padmini</strong><span>Product Lead</span></div>
      </div>
    </aside>
  );
}