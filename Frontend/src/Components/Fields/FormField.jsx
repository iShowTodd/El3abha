export function FieldError({ children }) {
  return (
    <p role="alert" className="mt-[8px] px-[4px] text-[14px] text-[#C0353F]">
      {children}
    </p>
  );
}

export function FormField({
  label,
  htmlFor,
  error = false,
  readOnly = false,
  disabled = false,
  variant = "comfortable",
  as: Tag = "div",
  onClick,
  className = "",
  children,
}) {
  const isCompact = variant === "compact";

  return (
    <Tag
      onClick={onClick}
      className={`relative block ${
        isCompact
          ? "rounded-[12px] px-[16px] pt-[10px] pb-[8px]"
          : "rounded-[14px] px-[20px] py-[10px] min-h-[64px] flex flex-col justify-center"
      } border transition-colors ${
        error
          ? "bg-white border-[#C0353F]"
          : readOnly
            ? "bg-[#F8FAFC] border-[#E2E8F0]"
            : "bg-white border-[#E2E8F0] focus-within:border-[#2563EB]"
      } ${disabled ? "opacity-60" : ""} ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      <label
        htmlFor={htmlFor}
        className={`block text-[#64748B] ${isCompact ? "text-[12px]" : "text-[13px]"}`}
      >
        {label}
      </label>
      {children}
    </Tag>
  );
}
