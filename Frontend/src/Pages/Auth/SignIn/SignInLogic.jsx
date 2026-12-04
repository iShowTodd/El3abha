import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../Context/Auth/AuthContext.js";
import { useAlert } from "../../../Context/Alert/AlertContext.js";
import { HOME_BY_ROLE } from "../authPaths.js";
import { isEmail } from "../validators.js";

export default function useSignIn() {
  const { login } = useAuth();
  const { showAlert } = useAlert();
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const setField = (key) => (value) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "", form: "" }));
  };

  async function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    if (!values.email.trim()) nextErrors.email = "Email is required";
    else if (!isEmail(values.email)) nextErrors.email = "Enter a valid email address";
    if (!values.password) nextErrors.password = "Password is required";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      const signedInUser = await login(values.email, values.password);
      showAlert(`Welcome back, ${signedInUser.name}!`, "success");

      const from = location.state?.from;
      if (from && signedInUser.role === "user") {
        navigate(from, { replace: true });
      } else {
        navigate(HOME_BY_ROLE[signedInUser.role] || "/", { replace: true });
      }
    } catch (error) {
      setErrors({
        form:
          error.message === "INVALID_CREDENTIALS"
            ? "Incorrect email or password"
            : "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return { values, errors, setField, submitting, handleSubmit };
}