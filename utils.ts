import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import FluidBackground from "./FluidBackground";

export default function MainLayout() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen w-full relative overflow-hidden" style={{ background: "#F6EFE8" }}>
      <FluidBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 overflow-y-auto">
            <div className={isHome ? "" : "p-6 lg:p-8 max-w-7xl mx-auto"}>
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
