import { useState } from "react";
import { useAlert } from "../../../../Context/Alert/AlertContext.js";
import { changePassword } from "../../../../services/profileService.js";
import { getSaveButtonProps } from "../saveButton.jsx";

const emptyFields = { current: "", next: "", confirm: "" };

export default function useProfileChangePasswordLogic({ user }) {
  const { showAlert } = useAlert();

  const [passwords, setPasswords] = useState(emptyFields);
  const [fieldErrors, setFieldErrors] = useState({});
  const [saveStatus, setSaveStatus] = useState("idle");

  const hasAnyInput = Object.values(passwords).some(Boolean);
  const hasErrors = Object.keys(fieldErrors).length > 0;

  const buttonState =
    saveStatus === "saving" ? "saving"
    : hasErrors ? "error"
    : saveStatus === "saved" && !hasAnyInput ? "saved"
    : hasAnyInput ? "active"
    : "disabled";

  function updateField(patch) {
    setPasswords((prev) => ({ ...prev, ...patch }));
    setFieldErrors({});
    setSaveStatus("idle");
  }

  function validateFields() {
    const errors = {};
    if (!passwords.current) errors.current = "Enter your current password.";
    if (passwords.next.length < 8) errors.next = "New password must be at least 8 characters.";
    if (passwords.confirm !== passwords.next) errors.confirm = "Passwords don't match.";
    return errors;
  }

  async function handleChangePassword() {
    const errors = validateFields();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSaveStatus("saving");
    try {
      await changePassword(user.id, passwords.current, passwords.next);
      setPasswords(emptyFields);
      setSaveStatus("saved");
      showAlert("Password changed successfully!", "success");
    } catch (e) {
      setSaveStatus("idle");
      setFieldErrors(
        e.message === "WRONG_PASSWORD"
          ? { current: "This isn't your current password." }
          : { form: e.message || "Something went wrong. Try again." }
      );
    }
  }

  const saveButton = getSaveButtonProps({
    state: buttonState,
    label: "Change password",
    savedLabel: "Password changed",
    onClick: handleChangePassword,
  });

  return { passwords, fieldErrors, updateField, saveButton };
}
