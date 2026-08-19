import { Bell, Search, Command } from "lucide-react";
import { useLocation } from "react-router-dom";

const titles = {
  "/": ["Dashboard", "Here's what's happening across your workspace."],
  "/projects": ["Projects", "Plan, track and ship your team's work."],
  "/tasks": ["My Tasks", "Keep your priorities moving."],
  "/team": ["Team", "See members, roles and workload at a glance."],
  "/analytics": ["Analytics", "Understand velocity, delivery and capacity."],
  "/settings": ["Settings", "Configure your workspace preferences."],
};

export default function Topbar() {
  const location = useLocation();
  const [title, subtitle] = titles[location.pathname] || titles["/"];

  return (
    <header className="topbar">
      <div className="mobile-brand">
        <div className="brand-mark"><Command size={16} /></div>
        <strong>ProjectForge</strong>
      </div>
      <div className="top-title">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="top-actions">
        <label className="search">
          <Search size={17} />
          <input placeholder="Search" aria-label="Search workspace" />
          <kbd>⌘ K</kbd>
        </label>
        <button className="icon-btn" aria-label="Notifications"><Bell size={18} /><span className="notif-dot" /></button>
        <div className="avatar avatar-small">MP</div>
      </div>
    </header>
  );
}