import { useId } from "react";
import { FieldError } from "./FormField.jsx";

export default function CheckboxField({
  checked,
  onChange,
  error,
  className = "",
  labelClassName,
  children,
}) {
  const id = useId();
  const labelClasses =
    labelClassName ||
    "flex cursor-pointer items-center gap-[8px] text-[14px] text-[#17243B]";

  return (
    <div className={className}>
      <label htmlFor={id} className={labelClasses}>
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="size-[16px] accent-[#2563EB]"
        />
        {children}
      </label>
      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}