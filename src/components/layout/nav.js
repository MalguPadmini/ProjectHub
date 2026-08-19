import { LayoutDashboard, FolderKanban, CheckSquare, Users, BarChart3, Settings, MoreHorizontal } from "lucide-react";

export const navItems = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard },
  { label: "Projects", to: "/projects", icon: FolderKanban },
  { label: "My Tasks", to: "/tasks", icon: CheckSquare },
  { label: "Team", to: "/team", icon: Users },
  { label: "Analytics", to: "/analytics", icon: BarChart3 },
  { label: "Settings", to: "/settings", icon: Settings },
];

export const mobileItems = [
  navItems[0], navItems[1], navItems[2], navItems[3],
  { label: "More", to: "/settings", icon: MoreHorizontal }
];