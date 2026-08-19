import { NavLink } from "react-router-dom";
import { mobileItems } from "./nav";

export default function MobileBottomNav() {
  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {mobileItems.map(({ label, to, icon: Icon }) => (
        <NavLink key={label} to={to} className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}>
          <Icon size={19} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}