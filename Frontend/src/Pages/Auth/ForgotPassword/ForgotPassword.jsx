import AuthLayout from "../AuthLayout.jsx";
import TextField from "../TextField.jsx";
import useForgotPassword from "./ForgotPasswordLogic.jsx";

export default function ForgotPassword() {
  const { email, setEmail, error, submitting, handleSubmit } = useForgotPassword();

  return (
    <AuthLayout
      title="Forgot password"
      subtitle="Enter your email and we'll send you a one-time code"
      actionLabel="Send OTP"
      onSubmit={handleSubmit}
      submitting={submitting}
    >
      <TextField label="Email address" type="email" value={email} onChange={setEmail} autoComplete="email" error={error} />
    </AuthLayout>
  );
}
