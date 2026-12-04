import { useId, useState } from "react";
import eyeIcon from "../../assets/icons/openEye.svg";
import eyeOffIcon from "../../assets/icons/closeEye.svg";
import { FormField, FieldError } from "./FormField.jsx";
import Button from "../Button.jsx";

export default function PasswordInput({
  label,
  value,
  onChange,
  autoComplete,
  error,
  autoFocus = false,
  placeholder = "",
  className = "",
}) {
  const id = useId();
  const [show, setShow] = useState(false);

  return (
    <div className={className}>
      <FormField label={label} htmlFor={id} error={!!error}>
        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          autoFocus={autoFocus}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          className="w-full bg-transparent outline-none text-[16px] text-[#17243B] placeholder:text-[#94A3B8] pr-[36px]"
        />
        <Button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-[20px] top-1/2 -translate-y-1/2 hover:opacity-80 transition-opacity"
          title={<img
            src={show ? eyeIcon : eyeOffIcon}
            alt=""
            className="size-[18px] object-contain"
          />}
        />
      </FormField>
      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}
