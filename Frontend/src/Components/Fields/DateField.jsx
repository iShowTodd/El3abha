import { useId, useRef } from "react";
import { FormField } from "./FormField.jsx";

export default function DateField({
  label,
  value,
  min,
  max,
  onChange,
  variant = "compact",
  className = "",
}) {
  const id = useId();
  const ref = useRef(null);

  const open = () => {
    try {
      ref.current?.showPicker();
    } catch {
      ref.current?.focus();
    }
  };

  return (
    <FormField
      label={label}
      htmlFor={id}
      variant={variant}
      onClick={open}
      className={className}
    >
      <input
        id={id}
        ref={ref}
        type="date"
        value={value}
        min={min}
        max={max}
        onChange={onChange}
        className="w-full cursor-pointer bg-transparent text-[14px] text-[#17243B] outline-none"
      />
    </FormField>
  );
}
