const BASE =
  "h-[46px] px-[28px] justify-center rounded-[12px] border-2 text-[16px] font-bold transition-colors";

const STATE_STYLES = {
  disabled: "bg-white border-[#E2E8F0] text-[#64748B] cursor-not-allowed",
  active:
    "bg-[#2563EB] border-[#2563EB] text-white hover:bg-white hover:text-[#2563EB]",
  saving: "bg-[#2563EB] border-[#2563EB] text-white opacity-70 cursor-wait",
  saved: "bg-[#15803D] border-[#15803D] text-white cursor-default",
  error: "bg-[#C0353F] border-[#C0353F] text-white hover:opacity-90",
};

export function getSaveButtonProps({
  state = "active",
  label,
  savedLabel,
  savingLabel = "Saving…",
  onClick,
}) {
  const title =
    state === "saved" ? savedLabel : state === "saving" ? savingLabel : label;

  return {
    type: "button",
    title,
    onClick,
    disabled: ["disabled", "saving", "saved"].includes(state),
    others: `${BASE} ${STATE_STYLES[state]}`,
  };
}
