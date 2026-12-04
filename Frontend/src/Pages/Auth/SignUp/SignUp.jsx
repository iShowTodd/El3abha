import AuthLayout from "../AuthLayout.jsx";
import TextField from "../TextField.jsx";
import PasswordInput from "../../../Components/Fields/PasswordInput.jsx";
import CheckboxField from "../../../Components/Fields/CheckboxField.jsx";
import useSignUp from "./SignUpLogic.jsx";

export default function SignUp() {
  const { values, errors, setField, submitting, handleSubmit } = useSignUp();

  return (
    <AuthLayout
      title="Create your account"
      actionLabel="Create account"
      onSubmit={handleSubmit}
      submitting={submitting}
      error={errors.form}
      switchText="Already have an account?"
      switchLabel="Sign in"
      switchTo="/login"
      showAdminNote
    >
      <TextField label="Full name" value={values.name} onChange={setField("name")} autoComplete="name" error={errors.name} />

      <div className="grid grid-cols-1 gap-[24px] sm:grid-cols-2">
        <TextField label="Email address" type="email" value={values.email} onChange={setField("email")} autoComplete="email" error={errors.email} />
        <TextField label="Phone number" type="tel" value={values.phone} onChange={setField("phone")} autoComplete="tel" error={errors.phone} />
      </div>

      <PasswordInput label="Password" value={values.password} onChange={setField("password")} autoComplete="new-password" error={errors.password} />
      <PasswordInput label="Confirm password" value={values.confirm} onChange={setField("confirm")} autoComplete="new-password" error={errors.confirm} />

      <CheckboxField checked={values.terms} onChange={setField("terms")} error={errors.terms}>
        I agree to the Terms of Service and Privacy Policy.
      </CheckboxField>
    </AuthLayout>
  );
}
