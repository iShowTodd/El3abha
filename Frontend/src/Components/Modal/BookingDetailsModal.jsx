import { Link } from "react-router-dom";
import Modal from "./Modal.jsx";
import StatusBadge from "../StatusBadge.jsx";
import Button from "../Button.jsx";
import directionsIcon from "../../assets/icons/direction.svg";
import {
  getGoogleMapsLinks,
  formatDuration,
  formatLongDate,
  formatTimeRange,
} from "../../utils/bookingUtils.js";

export default function BookingDetailsModal({
  booking,
  onClose,
  onBookAgain,
  onCancel,
}) {
  if (!booking) return null;

  const canCancel = ["confirmed", "pending", "upcoming"].includes(booking.status);
  const showDirections = ["pending", "confirmed", "upcoming"].includes(booking.status);
  const totalAmount = booking.total ?? booking.price ?? 0;
  const paidAmount = booking.paid ?? Math.round(totalAmount * 0.2);
  const remainingAmount = Math.max(0, totalAmount - paidAmount);

  return (
    <Modal
      open={Boolean(booking)}
      onClose={onClose}
      labelledBy="booking-details-title"
      variant="sheet"
      maxWidth="max-w-[540px]"
    >
      <div>
        <StatusBadge status={booking.status} variant="badge" />
        <h2
          id="booking-details-title"
          className="mt-[10px] text-[22px] font-bold text-[#17243B]"
        >
          {booking.stadiumName ?? booking.stadium}
        </h2>
        <p className="mt-[4px] text-[14px] text-[#64748B]">
          {booking.sport}
          {booking.area ? ` · ${booking.area}` : ""}
          {booking.city ? `, ${booking.city}` : ""}
        </p>
      </div>

      <dl className="mt-[16px] grid grid-cols-2 gap-[12px] rounded-[14px] border border-[#E2E8F0] bg-[#F8FAFC] p-[16px] text-[14px]">
        <div>
          <dt className="text-[12px] text-[#64748B]">Date</dt>
          <dd className="mt-[2px] font-semibold text-[#17243B]">
            {formatLongDate(booking.date)}
          </dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#64748B]">Time</dt>
          <dd className="mt-[2px] font-semibold text-[#17243B]">
            {formatTimeRange(booking.start, booking.end)}
          </dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#64748B]">Duration</dt>
          <dd className="mt-[2px] font-semibold text-[#17243B]">
            {formatDuration(booking.start, booking.end)}
          </dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#64748B]">Total price</dt>
          <dd className="mt-[2px] font-semibold text-[#17243B]">
            EGP {totalAmount}
          </dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#64748B]">Deposit paid</dt>
          <dd className="mt-[2px] font-semibold text-[#2563EB]">
            EGP {paidAmount}
          </dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#64748B]">Pay at venue</dt>
          <dd className="mt-[2px] font-semibold text-[#17243B]">
            EGP {remainingAmount}
          </dd>
        </div>
      </dl>

      <div className="mt-[20px] flex flex-col sm:flex-row gap-[10px]">
        {showDirections && booking.lat && booking.lng && (
          <Link
            to={getGoogleMapsLinks(booking.lat, booking.lng).directions}
            target="_blank"
            rel="noopener noreferrer"
            className="h-[46px] sm:flex-1 rounded-[12px] bg-[#2563EB] px-[16px] text-[14px] font-bold text-white flex items-center justify-center gap-[8px] hover:bg-[#1D4ED8] transition-colors"
          >
            <img
              src={directionsIcon}
              className="size-[16px] brightness-0 invert"
            />
            Get directions
          </Link>
        )}
        {!showDirections && onBookAgain && (
          <Button
            type="button"
            onClick={() => {
              onClose();
              onBookAgain(booking);
            }}
            className="h-[46px] flex-1 rounded-[12px] bg-[#2563EB] px-[16px] text-[14px] font-bold text-white hover:bg-[#1D4ED8] transition-colors"
            title="Book again"
          />
        )}
        {canCancel && onCancel && (
          <Button
            type="button"
            onClick={() => {
              onClose();
              onCancel(booking);
            }}
            className="h-[46px] sm:flex-1 rounded-[12px] border border-[#C0353F] bg-white px-[16px] text-[14px] font-bold text-[#C0353F] hover:bg-[#FEF2F2] transition-colors"
            title="Cancel booking"
          />
        )}

      </div>
    </Modal>
  );
}
