import { useId } from "react";
import { FormField, FieldError } from "../../Components/Fields/FormField.jsx";
import InputField from "../../Components/Fields/InputFields.jsx";

export default function TextField({
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  placeholder = "",
  error,
  className = "",
}) {
  const id = useId();

  return (
    <div className={className}>
      <FormField label={label} htmlFor={id} error={Boolean(error)}>
        <InputField
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          placeholder={placeholder}
        />
      </FormField>
      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}
