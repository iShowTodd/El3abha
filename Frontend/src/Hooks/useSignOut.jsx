import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/Auth/AuthContext.js";

export default function useSignOut() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return function signOut() {
    logout();
    navigate("/");
  };
}
