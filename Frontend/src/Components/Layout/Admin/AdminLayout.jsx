import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../../OtherNavbar/Navbar.jsx";
import Sidebar from "../../../Pages/Admin/Components/Sidebar.jsx";

export default function AdminLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 min-w-0 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}