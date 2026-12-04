import checkCircleIcon from "../../../assets/icons/circle-check.svg";
import Button from "../../../Components/Button.jsx";

export default function RoleOption({ icon, label, selected, onSelect }) {
  return (
    <Button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`flex h-[72px] w-full items-center gap-[16px] rounded-[14px] border px-[20px] text-left transition-colors ${
        selected ? "border-[#2563EB] bg-[#EFF6FF]" : "border-[#E2E8F0] bg-white hover:border-[#94A3B8]"
      }`}
      title={
        <>
          <img src={icon} alt="" className="size-[28px] object-contain" />
          <span className="flex-1 text-[16px] font-medium text-[#17243B]">
            {label}
          </span>
          {selected ? (
            <img
              src={checkCircleIcon}
              alt=""
              className="size-[22px] object-contain"
            />
          ) : (
            <span className="size-[22px] rounded-full border border-[#CBD5E1]" />
          )}
        </>
      }
    />
  );
}
