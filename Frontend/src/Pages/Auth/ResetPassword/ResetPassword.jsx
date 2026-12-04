import { Navigate } from "react-router-dom";
import AuthLayout from "../AuthLayout.jsx";
import PasswordInput from "../../../Components/Fields/PasswordInput.jsx";
import useResetPassword from "./ResetPasswordLogic.jsx";

export default function ResetPassword() {
  const { email, code, values, errors, setField, submitting, handleSubmit } = useResetPassword();

  if (!email || !code) return <Navigate to="/forgot-password" replace />;

  return (
    <AuthLayout
      title="Reset password"
      subtitle="Choose a new password for your account"
      actionLabel="Confirm"
      onSubmit={handleSubmit}
      submitting={submitting}
      error={errors.form}
    >
      <PasswordInput label="Password" value={values.password} onChange={setField("password")} autoComplete="new-password" error={errors.password} />
      <PasswordInput label="Confirm password" value={values.confirm} onChange={setField("confirm")} autoComplete="new-password" error={errors.confirm} />
    </AuthLayout>
  );
}
