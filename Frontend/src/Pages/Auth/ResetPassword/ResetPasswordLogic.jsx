import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { resetPassword } from "../../../services/authService.js";
import { MIN_PASSWORD } from "../validators.js";

export default function useResetPassword() {
  const navigate = useNavigate();
  const { email, code } = useLocation().state ?? {};

  const [values, setValues] = useState({ password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const setField = (key) => (val) => {
    setValues((v) => ({ ...v, [key]: val }));
    setErrors((e) => ({ ...e, [key]: "", form: "" }));
  };

  async function handleSubmit(ev) {
    ev.preventDefault();
    const found = {};
    if (!values.password) found.password = "Password is required";
    else if (values.password.length < MIN_PASSWORD)
      found.password = `Password must be at least ${MIN_PASSWORD} characters`;
    if (!values.confirm) found.confirm = "Please confirm your password";
    else if (values.confirm !== values.password) found.confirm = "Passwords do not match";
    setErrors(found);
    if (Object.keys(found).length) return;

    setSubmitting(true);
    try {
      await resetPassword(email, code, values.password);
      navigate("/login", { replace: true });
    } catch (err) {
      setErrors({
        form:
          err.message === "INVALID_OTP"
            ? "Your code is no longer valid. Please request a new one."
            : "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return { email, code, values, errors, setField, submitting, handleSubmit };
}
