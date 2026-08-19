import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import MobileBottomNav from "./MobileBottomNav";

export default function AppLayout({ children }) {
  return (
    <div className="app-shell">
      <div className="app-frame">
        <Sidebar />
        <div className="app-main">
          <Topbar />
          <main className="page-content">{children}</main>
        </div>
      </div>
      <MobileBottomNav />
    </div>
  );
}