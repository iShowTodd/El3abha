import Button from "./Button.jsx";

export default function FilterTabs({
  items,
  activeKey,
  onChange,
  className = "",
  buttonClassName = "h-[40px] px-[20px] text-[14px] font-semibold",
}) {
  return (
    <div
      className={`flex gap-[8px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}
    >
      {items.map((item) => {
        const isActive = item.key === activeKey;
        const text =
          item.count !== undefined ? `${item.label} (${item.count})` : item.label;

        return (
          <Button
            key={item.key}
            type="button"
            onClick={() => onChange(item.key)}
            aria-pressed={isActive}
            className={`shrink-0 rounded-full transition-colors ${buttonClassName} ${
              isActive
                ? "bg-[#EEF4FF] text-[#2563EB]"
                : "bg-[#F1F5F9] text-[#475569] hover:text-[#2563EB]"
            }`}
            title={text}
          />
        );
      })}
    </div>
  );
}
