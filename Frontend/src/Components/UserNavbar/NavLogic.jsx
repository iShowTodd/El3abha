import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/Auth/AuthContext.js";
import useSignOut from "../../Hooks/useSignOut.jsx";

export default function useNavLogic() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const signOut = useSignOut();

  const menuRef = useRef(null);
  const headerRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuOpen && menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
      if (mobileOpen && headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, mobileOpen]);

  function closeAllMenus() {
    setMenuOpen(false);
    setMobileOpen(false);
  }

  function goTo(path) {
    closeAllMenus();
    navigate(path);
  }

  function handleSignOut() {
    closeAllMenus();
    signOut();
  }


  return {
    user,
    menuRef,
    headerRef,
    menuOpen,
    mobileOpen,
    toggleMenu: () => setMenuOpen((prev) => !prev),
    toggleMobile: () => setMobileOpen((prev) => !prev),
    closeMobile: () => setMobileOpen(false),
    closeAllMenus,
    goTo,
    handleSignOut,
  };
}
