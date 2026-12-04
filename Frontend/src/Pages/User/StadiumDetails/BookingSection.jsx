import Button from "../../../Components/Button.jsx";
import DateField from "../../../Components/Fields/DateField.jsx";
import { formatDuration, formatHour, formatRange } from "../../../utils/bookingUtils.js";

import checkIcon from "../../../assets/icons/check.svg";

export default function BookingSection({ price, duration = 1, date, onDateChange, slots, hour, onPickHour, slotsLoading, payment, onContinue }) {
  return (
    <>
      <section className="rounded-[20px] border border-[#E2E8F0] bg-white p-[20px]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-[12px] gap-y-[4px]">
          <h2 className="text-[18px] font-bold text-[#17243B]">
            Book your next game
          </h2>
          <p className="text-[24px] font-bold text-[#2563EB]">
            EGP {price} / hour
          </p>
        </div>

        <DateField
          label="Date"
          value={date}
          onChange={(e) => onDateChange(e.target.value)}
          className="mt-[16px]"
        />

        <h3 className="mt-[20px] text-[14px] font-bold text-[#17243B]">
          Available time slots
        </h3>

        {slotsLoading ? (
          <p className="mt-[12px] text-[14px] text-[#64748B]">Loading times...</p>
        ) : slots.length === 0 ? (
          <p className="mt-[12px] text-[14px] text-[#64748B]">
            No available times on this date. Try another day.
          </p>
        ) : (
          <div className="mt-[12px] grid grid-cols-2 gap-[12px] sm:grid-cols-4 lg:grid-cols-2">
            {slots.map((h) => {
              const selected = h === hour;
              return (
                <Button
                  key={h}
                  type="button"
                  onClick={() => onPickHour(h)}
                  aria-pressed={selected}
                  className={`flex h-[40px] items-center justify-center gap-[6px] rounded-[10px] text-[14px] font-bold transition-colors ${
                    selected
                      ? "bg-[#2563EB] text-white"
                      : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]"
                  }`}
                  title={
                    <>
                      {formatHour(h)}
                      {selected && (
                        <img
                          src={checkIcon}
                          alt=""
                          className="size-[14px] brightness-0 invert"
                        />
                      )}
                    </>
                  }
                />
              );
            })}
          </div>
        )}

        {hour !== null && (
          <p className="mt-[16px] text-[13px] text-[#17243B]">
            Selected: {formatRange(hour, hour + duration)} · {formatDuration(hour, hour + duration)}
          </p>
        )}

        <div className="mt-[16px] flex items-center justify-between">
          <span className="text-[18px] font-bold text-[#17243B]">Total</span>
          <span className="text-[20px] font-bold text-[#2563EB]">
            EGP {payment.total}
          </span>
        </div>

        <div className="mt-[12px] flex flex-col gap-[4px] border-t border-[#E2E8F0] pt-[12px] text-[14px] font-bold text-[#17243B]">
          <p>Deposit to pay now: EGP {payment.deposit}</p>
          <p>Pay at the venue: EGP {payment.remaining}</p>
        </div>

        <Button
          type="button"
          title="Continue to booking"
          disabled={hour === null}
          onClick={onContinue}
          others="mt-[16px] h-[46px] w-full justify-center rounded-[10px] bg-[#2563EB] text-[14px] font-bold text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
        />
      </section>

      <div className="rounded-[12px] bg-[#EFF6FF] p-[16px]">
        <h3 className="text-[13px] font-bold text-[#2563EB]">Deposit policy</h3>
        <p className="mt-[8px] text-[14px] leading-[1.5] text-[#17243B]">
          You pay a deposit of EGP {payment.deposit} via InstaPay to confirm
          your booking. The deposit is non-refundable, and bookings can't be
          cancelled once submitted.
        </p>
      </div>
    </>
  );
}
