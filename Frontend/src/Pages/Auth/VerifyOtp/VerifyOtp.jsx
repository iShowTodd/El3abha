import { Navigate } from "react-router-dom";
import Button from "../../../Components/Button.jsx";
import AuthLayout from "../AuthLayout.jsx";
import OtpInput from "./OtpInput.jsx";
import useVerifyOtp from "./VerifyOtpLogic.js";

export default function VerifyOtp() {
  const {
    email, digits, setDigits, error, submitting, resending, countdown, handleSubmit, handleResend,
  } = useVerifyOtp();

  if (!email) return <Navigate to="/forgot-password" replace />;

  return (
    <AuthLayout
      title="Verify OTP"
      subtitle="Code sent to the email. Please check your email and enter your OTP"
      actionLabel="Check"
      onSubmit={handleSubmit}
      submitting={submitting}
      error={error}
    >
      <OtpInput value={digits} onChange={setDigits} error={Boolean(error)} />

      <div className="text-center text-[14px] text-[#64748B]">
        {countdown.isFinished ? (
          <Button
            type="button"
            onClick={handleResend}
            disabled={resending}
            className="text-[#2563EB] underline disabled:opacity-60"
            title={resending ? "Sending..." : "Resend"}
          />
        ) : (
          <span>Resend in {countdown.formatted}</span>
        )}
      </div>
    </AuthLayout>
  );
}
