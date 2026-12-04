import { useId } from "react";
import { FormField } from "./FormField.jsx";
import chevronIcon from "../../assets/icons/chevron-down.svg";

export default function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder,
  disabled = false,
  variant = "comfortable",
  className = "",
  children,
}) {
  const id = useId();
  const isCompact = variant === "compact";

  if (isCompact) {
    return (
      <FormField
        label={label}
        htmlFor={id}
        disabled={disabled}
        variant="compact"
        as="label"
        className={className}
      >
        <select
          id={id}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className="w-full appearance-none bg-transparent pr-[28px] text-[14px] text-[#17243B] outline-none"
        >
          {children}
        </select>
        <img
          src={chevronIcon}
          alt=""
          aria-hidden="true"
          className="size-[16px] pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2"
        />
      </FormField>
    );
  }

  return (
    <FormField
      label={label}
      htmlFor={id}
      variant="comfortable"
      className={className}
    >
      <span aria-hidden="true" className="block h-[24px]" />
      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 size-full bg-transparent outline-none appearance-none text-[16px] text-[#17243B] px-[20px] pt-[30px] pb-[10px] pr-[48px] cursor-pointer disabled:cursor-not-allowed disabled:text-[#94A3B8]"
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options
          ? options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))
          : children}
      </select>
      <img
        src={chevronIcon}
        alt=""
        aria-hidden="true"
        className="size-[20px] object-contain absolute right-[20px] top-1/2 -translate-y-1/2 pointer-events-none"
      />
    </FormField>
  );
}
