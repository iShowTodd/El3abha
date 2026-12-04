import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { sendOtp } from "../../../services/authService.js";
import { isEmail } from "../validators.js";

export default function useForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmailValue] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const setEmail = (val) => {
    setEmailValue(val);
    setError("");
  };

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (!email.trim()) return setError("Email is required");
    if (!isEmail(email)) return setError("Enter a valid email address");

    setSubmitting(true);
    try {
      await sendOtp(email);
      navigate("/verify-otp", { state: { email: email.trim() } });
    } catch (err) {
      setError(
        err.message === "NO_ACCOUNT"
          ? "No account found with this email"
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return { email, setEmail, error, submitting, handleSubmit };
}
