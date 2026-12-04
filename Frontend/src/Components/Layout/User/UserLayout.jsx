import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../../UserNavbar/Navbar.jsx";
import Footer from "../../Footer/Footer.jsx";

export default function UserLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
  }, [pathname]);

  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}
