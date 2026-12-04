import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function useChooseRole() {
  const navigate = useNavigate();
  const [role, setRole] = useState("user");

  function handleSubmit(e) {
    e.preventDefault();
    navigate("/signup", { state: { role } });
  }

  return { role, setRole, handleSubmit };
}
