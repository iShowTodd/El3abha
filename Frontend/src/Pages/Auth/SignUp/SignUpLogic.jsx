import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../Context/Auth/AuthContext.js";
import { registerUser } from "../../../services/authService.js";
import { homeForRole } from "../authPaths.js";
import { isEmail, isPhone, MIN_PASSWORD } from "../validators.js";

export default function useSignUp() {
  const navigate = useNavigate();
  const location = useLocation();
  const { updateUser } = useAuth();
  const role = location.state?.role ?? "user";

  const [values, setValues] = useState({
    name: "", email: "", phone: "", password: "", confirm: "", terms: false,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const setField = (key) => (val) => {
    setValues((v) => ({ ...v, [key]: val }));
    setErrors((e) => ({ ...e, [key]: "", form: "" }));
  };

  function validate() {
    const e = {};
    if (!values.name.trim()) e.name = "Full name is required";
    if (!values.email.trim()) e.email = "Email is required";
    else if (!isEmail(values.email)) e.email = "Enter a valid email address";
    if (!values.phone.trim()) e.phone = "Phone number is required";
    else if (!isPhone(values.phone)) e.phone = "Enter a valid phone number";
    if (!values.password) e.password = "Password is required";
    else if (values.password.length < MIN_PASSWORD)
      e.password = `Password must be at least ${MIN_PASSWORD} characters`;
    if (!values.confirm) e.confirm = "Please confirm your password";
    else if (values.confirm !== values.password) e.confirm = "Passwords do not match";
    if (!values.terms) e.terms = "You must accept the terms to continue";
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    setSubmitting(true);
    try {
      const newUser = await registerUser({
        name: values.name,
        email: values.email,
        phone: values.phone,
        password: values.password,
        role,
      });
      updateUser(newUser);
      navigate(homeForRole(newUser.role), { replace: true });
    } catch (err) {
      setErrors({
        form:
          err.message === "EMAIL_EXISTS"
            ? "An account with this email already exists"
            : "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return { values, errors, setField, submitting, handleSubmit };
}
