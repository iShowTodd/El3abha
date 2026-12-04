export default function InputField({
  id,
  type = "text",
  value,
  onChange,
  autoComplete,
  placeholder = "",
  className = "",
  rows,
  ...props
}) {
  const classes = `w-full bg-transparent outline-none text-[16px] text-[#17243B] placeholder:text-[#94A3B8] ${className}`.trim();

  if (rows) {
    return (
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`${classes} resize-none`}
        {...props}
      />
    );
  }

  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      autoComplete={autoComplete}
      placeholder={placeholder}
      className={classes}
      {...props}
    />
  );
}
