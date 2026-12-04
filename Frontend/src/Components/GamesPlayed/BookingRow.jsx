import Button from "../Button.jsx";
import StatusBadge from "../StatusBadge.jsx";
import { formatShortDate, formatTimeRange } from "../../utils/bookingUtils.js";
import ballIcon from "../../assets/icons/ballIcon.svg";

export const TABLE_COLUMNS =
  "md:grid-cols-[minmax(0,2.4fr)_minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.6fr)]";

const ROW_ACTIONS = {
  confirmed: ["details", "cancel"],
  upcoming: ["details", "cancel"],
  pending: ["details", "cancel"],
  completed: ["again"],
  rejected: ["again"],
  cancelled: ["again"],
};

export default function BookingRow({
  booking,
  onShowDetails,
  onCancel,
  onBookAgain,
}) {
  const { sport, date, start, end, status } = booking;
  const stadiumName = booking.stadiumName ?? booking.stadium;
  const price = booking.total ?? booking.price;
  const formattedDate = formatShortDate(date);
  const formattedTime = formatTimeRange(start, end);

  const actions = ROW_ACTIONS[status] ?? [];

  return (
    <li
      className={`flex flex-wrap items-center gap-x-[12px] gap-y-[12px] py-[16px] border-b border-[#E2E8F0] lg:grid lg:gap-[16px] ${TABLE_COLUMNS}`}
    >
      <div className="flex items-center gap-[16px] min-w-0 flex-1 basis-[240px] md:basis-auto">
        <div
          className={`shrink-0 size-[42px] rounded-[14px] flex items-center justify-center ${
            status === "cancelled" ? "bg-[#64748B]" : "bg-[#2563EB]"
          }`}
        >
          <img src={ballIcon} alt="" className="size-[32px] object-contain" />
        </div>
        <div className="min-w-0">
          <p className="text-[16px] font-bold text-[#17243B] leading-tight truncate mb-[4px]">
            {stadiumName}
          </p>
          <p className="text-[12px] text-[#64748B]">
            {sport}
          </p>
          <p className="lg:hidden text-[12px] text-[#64748B]">
            {formattedDate} · {formattedTime} · EGP {price}
          </p>
        </div>
      </div>

      <div className="hidden lg:block">
        <p className="text-[14px] font-semibold text-[#17243B]">{formattedDate}</p>
        <p className="text-[12px] text-[#64748B]">{formattedTime}</p>
      </div>

      <p className="hidden lg:block text-[16px] font-bold text-[#17243B]">
        EGP {price}
      </p>

      <div>
        <StatusBadge status={status} />
      </div>

      <div className="flex items-center gap-[8px] ml-auto md:ml-0 md:justify-end">
        {actions.includes("details") && (
          <Button
            type="button"
            title="Details"
            onClick={() => onShowDetails(booking)}
            others="h-[46px] justify-center px-[20px] rounded-[10px] border border-[#E2E8F0] text-[14px] font-bold text-[#17243B] hover:text-[#2563EB] transition-colors"
          />
        )}
        {actions.includes("cancel") && (
          <Button
            type="button"
            title="Cancel"
            onClick={() => onCancel(booking)}
            others="h-[46px] justify-center px-[20px] rounded-[10px] border border-[#C0353F] text-[14px] font-bold text-[#C0353F] hover:bg-[#C0353F] hover:text-white transition-colors"
          />
        )}
        {actions.includes("again") && (
          <Button
            type="button"
            title="Book again"
            onClick={() => onBookAgain(booking)}
            others="h-[46px] justify-center px-[20px] rounded-[10px] border border-[#2563EB] text-[14px] font-bold text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-colors"
          />
        )}
      </div>
    </li>
  );
}
