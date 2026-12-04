import PasswordInput from "../../../../Components/Fields/PasswordInput.jsx";
import { FieldError } from "../../../../Components/Fields/FormField.jsx";
import Button from "../../../../Components/Button.jsx";
import Title from "../../../../Components/Title.jsx";
import ProfileCard from "../ProfileCard.jsx";
import useProfileChangePasswordLogic from "./ProfileChangePasswordLogic.jsx";

export default function ProfileChangePassword({ user }) {
  const { passwords, fieldErrors, updateField, saveButton } =
    useProfileChangePasswordLogic({ user });

  return (
    <ProfileCard id="change-password">
      <Title title="Change password" />

      <div className="mt-[24px] grid gap-[16px] sm:grid-cols-2">
        <PasswordInput
          label="Current password"
          value={passwords.current}
          onChange={(v) => updateField({ current: v })}
          autoComplete="current-password"
          error={fieldErrors.current}
          className="sm:col-span-2"
        />
        <PasswordInput
          label="New password"
          value={passwords.next}
          onChange={(v) => updateField({ next: v })}
          autoComplete="new-password"
          error={fieldErrors.next}
        />
        <PasswordInput
          label="Confirm new password"
          value={passwords.confirm}
          onChange={(v) => updateField({ confirm: v })}
          autoComplete="new-password"
          error={fieldErrors.confirm}
        />
      </div>

      {fieldErrors.form && <FieldError>{fieldErrors.form}</FieldError>}

      <div className="mt-[24px] flex justify-end">
        <Button {...saveButton} />
      </div>
    </ProfileCard>
  );
}
