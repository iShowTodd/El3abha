import Modal from "./Modal.jsx";
import Button from "../Button.jsx";
import calendarXIcon from "../../assets/icons/calendarXIcon.svg";
import { formatShortDate, formatTimeRange } from "../../utils/bookingUtils.js";

export default function CancelBookingModal({
  booking,
  busy,
  error,
  onKeep,
  onConfirm,
}) {
  if (!booking) return null;

  return (
    <Modal
      open={Boolean(booking)}
      onClose={onKeep}
      busy={busy}
      labelledBy="cancel-title"
      variant="sheet"
      maxWidth="max-w-[500px]"
    >
      <div className="flex items-center gap-[16px]">
        <div className="size-[48px] shrink-0 rounded-full bg-[#FDECEE] flex items-center justify-center">
          <img
            className="size-[24px] object-contain"
            alt=""
            src={calendarXIcon}
          />
        </div>
        <h2 id="cancel-title" className="text-[20px] font-bold text-[#17243B]">
          Cancel this booking?
        </h2>
      </div>

      <div className="mt-[20px] rounded-[14px] border border-[#E2E8F0] bg-[#F8FAFC] px-[20px] py-[14px]">
        <p className="text-[16px] font-bold text-[#17243B] mb-[2px]">
          {booking.stadiumName ?? booking.stadium}
        </p>
        <p className="text-[14px] text-[#64748B]">
          {booking.sport}
        </p>
        <p className="text-[14px] text-[#64748B]">
          {formatShortDate(booking.date)} ·{" "}
          {formatTimeRange(booking.start, booking.end)}
        </p>
      </div>

      <p className="mt-[16px] text-[14px] text-[#64748B]">
        Your slot will be released for other players. The deposit is
        non-refundable. This can&apos;t be undone.
      </p>

      {error && (
        <p role="alert" className="mt-[8px] px-[4px] text-[14px] text-[#C0353F]">
          {error}
        </p>
      )}

      <div className="mt-[20px] flex flex-col sm:flex-row-reverse gap-[12px]">
        <Button
          type="button"
          onClick={onConfirm}
          disabled={busy}
          className="h-[46px] sm:px-[24px] rounded-[12px] bg-[#C0353F] text-white text-[14px] font-bold border border-[#C0353F] hover:bg-white hover:text-[#C0353F] transition-colors disabled:opacity-60 disabled:cursor-wait"
          title={busy ? "Cancelling…" : "Yes, cancel booking"}
        />
        <Button
          type="button"
          onClick={onKeep}
          disabled={busy}
          className="h-[46px] sm:px-[24px] rounded-[12px] border border-[#E2E8F0] text-[14px] font-bold text-[#17243B] hover:text-[#2563EB] transition-colors disabled:opacity-60"
          title="Keep booking"
        />
      </div>
    </Modal>
  );
}
