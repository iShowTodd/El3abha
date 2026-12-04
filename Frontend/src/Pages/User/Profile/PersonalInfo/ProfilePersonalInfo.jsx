import { useId } from "react";
import { egyptGovernorates } from "../../../../Data/locationData.js";
import { FormField, FieldError } from "../../../../Components/Fields/FormField.jsx";
import SelectField from "../../../../Components/Fields/SelectField.jsx";
import InputField from "../../../../Components/Fields/InputFields.jsx";
import Button from "../../../../Components/Button.jsx";
import Title from "../../../../Components/Title.jsx";
import ProfileCard from "../ProfileCard.jsx";
import useProfilePersonalInfoLogic from "./ProfilePersonalInfoLogic.jsx";

export default function ProfilePersonalInfo({ user, updateUser }) {
  const { form, errorMessage, updateField, saveButton } =
    useProfilePersonalInfoLogic({ user, updateUser });

  const nameId = useId();
  const phoneId = useId();
  const emailId = useId();

  return (
    <ProfileCard id="personal-information">
      <Title title="Personal information" />

      <div className="mt-[24px] grid gap-[16px] sm:grid-cols-2">
        <FormField label="Full name" htmlFor={nameId}>
          <InputField
            id={nameId}
            value={form.name}
            onChange={(e) => updateField({ name: e.target.value })}
            autoComplete="name"
          />
        </FormField>

        <FormField label="Phone number" htmlFor={phoneId}>
          <InputField
            id={phoneId}
            value={form.phone}
            onChange={(e) => updateField({ phone: e.target.value })}
            autoComplete="tel"
          />
        </FormField>

        <FormField label="Email address" htmlFor={emailId}>
          <InputField
            id={emailId}
            value={form.email}
            onChange={(e) => updateField({ email: e.target.value })}
            autoComplete="email"
          />
        </FormField>

        <SelectField
          label="City"
          value={form.city}
          onChange={(city) => updateField({ city })}
          options={egyptGovernorates}
          placeholder="Select city"
        />
      </div>

      {errorMessage && <FieldError>{errorMessage}</FieldError>}

      <div className="mt-[24px] flex justify-end">
        <Button {...saveButton} />
      </div>
    </ProfileCard>
  );
}
