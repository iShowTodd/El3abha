import { useState, useCallback, useMemo } from "react";
import { AuthContext } from "./AuthContext.js";
import { mockUsers } from "../../Data/Mockdata.js";

export function AuthProvider({ children }) {
  const [logoutPending, setLogoutPending] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("el3abha-user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((email, password) => {
    const found = mockUsers.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );
    if (!found) {
      throw new Error("INVALID_CREDENTIALS");
    }
    const signedInUser = { ...found };
    setLogoutPending(false);
    setUser(signedInUser);
    localStorage.setItem("el3abha-user", JSON.stringify(signedInUser));
    return found;
  }, []);

  const logout = useCallback(() => {
    setLogoutPending(true);
    setUser(null);
    localStorage.removeItem("el3abha-user");
  }, []);

  const updateUser = useCallback((updatedUser) => {
    setLogoutPending(false);
    setUser(updatedUser ? { ...updatedUser } : null);
    if (updatedUser) {
      localStorage.setItem("el3abha-user", JSON.stringify(updatedUser));
    } else {
      localStorage.removeItem("el3abha-user");
    }
  }, []);

  const clearLogoutPending = useCallback(() => setLogoutPending(false), []);

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
      updateUser,
      logoutPending,
      clearLogoutPending,
    }),
    [user, login, logout, updateUser, logoutPending, clearLogoutPending]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}