import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { sendOtp, verifyOtp } from "../../../services/authService.js";
import useCountdown from "../../../Hooks/useCountdown.jsx";
import { OTP_LENGTH } from "./otpConstants.js";

const EMPTY = () => Array(OTP_LENGTH).fill("");

export default function useVerifyOtp() {
  const navigate = useNavigate();
  const email = useLocation().state?.email;
  const countdown = useCountdown(30);

  const [digits, setDigitsState] = useState(EMPTY);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  const setDigits = (next) => {
    setDigitsState(next);
    setError("");
  };

  async function handleSubmit(ev) {
    ev.preventDefault();
    const code = digits.join("");
    if (code.length < OTP_LENGTH) return setError("Enter the 6-digit code");

    setSubmitting(true);
    try {
      await verifyOtp(email, code);
      navigate("/reset-password", { state: { email, code } });
    } catch (err) {
      setError(
        err.message === "INVALID_OTP"
          ? "Invalid code. Please try again."
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResend() {
    setResending(true);
    try {
      await sendOtp(email);
      setDigitsState(EMPTY());
      setError("");
      countdown.reset();
    } catch {
      setError("Couldn't resend the code. Please try again.");
    } finally {
      setResending(false);
    }
  }

  return { email, digits, setDigits, error, submitting, resending, countdown, handleSubmit, handleResend };
}
