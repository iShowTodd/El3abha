import { Link } from "react-router-dom";
import AuthLayout from "../AuthLayout.jsx";
import TextField from "../TextField.jsx";
import PasswordInput from "../../../Components/Fields/PasswordInput.jsx";
import CheckboxField from "../../../Components/Fields/CheckboxField.jsx";
import useSignIn from "./SignInLogic.jsx";

export default function SignIn() {
  const { values, errors, setField, submitting, handleSubmit } = useSignIn();

  return (
    <AuthLayout
      title="Welcome back"
      actionLabel="Sign in"
      onSubmit={handleSubmit}
      submitting={submitting}
      error={errors.form}
      switchText="New to El3abha?"
      switchLabel="Create an account"
      switchTo="/role"
      showAdminNote
    >
      <TextField label="Email address" type="email" value={values.email} onChange={setField("email")} autoComplete="email" error={errors.email} />
      <PasswordInput label="Password" value={values.password} onChange={setField("password")} autoComplete="current-password" error={errors.password} />

      <div className="flex items-center justify-between">
        <CheckboxField checked={values.remember} onChange={setField("remember")}>
          Remember me
        </CheckboxField>
        <Link to="/forgot-password" className="text-[14px] text-[#2563EB] underline">
          Forgot password?
        </Link>
      </div>
    </AuthLayout>
  );
}
