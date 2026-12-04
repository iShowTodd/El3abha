import { useState } from "react";

export default function useProfileDeleteAccountLogic({ onDelete }) {
  const [isOpen, setIsOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  function closePanel() {
    setIsOpen(false);
    setPassword("");
    setErrorMessage("");
  }

  function changePassword(value) {
    setPassword(value);
    setErrorMessage("");
  }

  async function handleDelete() {
    setIsDeleting(true);
    setErrorMessage("");
    try {
      await onDelete(password);
    } catch (e) {
      setIsDeleting(false);
      setErrorMessage(
        e.message === "WRONG_PASSWORD"
          ? "That's not your password."
          : e.message || "Something went wrong. Try again."
      );
    }
  }

  return {
    isOpen,
    openPanel: () => setIsOpen(true),
    closePanel,
    password,
    changePassword,
    errorMessage,
    isDeleting,
    handleDelete,
  };
}
