import { formatHour } from "../../../../utils/bookingUtils.js";
import checkIcon from "../../../../assets/icons/check.svg";

export default function HomeGroundCard({ description, facilities, openFrom, openTo }) {
  return (
    <section className="rounded-[20px] border border-[#E2E8F0] bg-white p-[20px]">
      <h2 className="text-[18px] font-bold text-[#17243B]">
        Your next home ground
      </h2>
      <p className="mt-[12px] text-[14px] leading-[1.5] text-[#64748B]">
        {description}
      </p>

      <ul className="mt-[16px] flex flex-wrap gap-x-[24px] gap-y-[8px]">
        {facilities.map((f) => (
          <li
            key={f}
            className="flex items-center gap-[8px] text-[14px] text-[#17243B]"
          >
            <img src={checkIcon} alt="" className="size-[14px]" />
            {f}
          </li>
        ))}
      </ul>

      <p className="mt-[16px] text-[13px] text-[#64748B]">
        Open daily · {formatHour(openFrom)}–{formatHour(openTo)}
      </p>
    </section>
  );
}
