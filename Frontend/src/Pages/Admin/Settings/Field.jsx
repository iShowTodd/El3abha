import { useId } from "react";
import { FormField } from "../../../Components/Fields/FormField.jsx";
import InputField from "../../../Components/Fields/InputFields.jsx";

export default function Field({ label, value, onChange, type = "text" }) {
  const id = useId();

  return (
    <FormField label={label} htmlFor={id} variant="compact">
      <InputField
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-sm text-slate-700 outline-none"
      />
    </FormField>
  );
}