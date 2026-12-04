import { formatDuration, formatRange, formatDayWithWeekday } from "../../../utils/bookingUtils.js";

export default function BookingSummary({ stadium, date, hour, payment }) {
  const summaryRows = [
    { label: "Date", value: formatDayWithWeekday(date) },
    { label: "Time", value: formatRange(hour, hour + stadium.durationHours) },
    { label: "Duration", value: formatDuration(hour, hour + stadium.durationHours) },
  ];
  const paymentRows = [
    { label: "Total", value: `EGP ${payment.total}` },
    { label: "Deposit to pay now", value: `EGP ${payment.deposit}` },
    { label: "Pay at the venue", value: `EGP ${payment.remaining}` },
  ];

  return (
    <section className="rounded-[20px] border border-[#E2E8F0] bg-white p-[20px]">
      <h2 className="text-[18px] font-bold text-[#17243B]">Booking summary</h2>
      <img src={stadium.image} alt={stadium.name} className="mt-[16px] aspect-[16/7] w-full rounded-[12px] object-cover lg:aspect-[16/9]"/>
      <h3 className="mt-[16px] text-[18px] font-bold text-[#17243B]">
        {stadium.name}
      </h3>
      <p className="mt-[4px] text-[13px] text-[#64748B]">
        {stadium.area}, {stadium.city} · {stadium.sport}
      </p>

      <dl className="mt-[16px] flex flex-col gap-[12px] border-t border-[#E2E8F0] pt-[16px] text-[14px]">
        {summaryRows.map((r) => (
          <div key={r.label} className="flex justify-between gap-[16px]">
            <dt className="text-[#64748B]">{r.label}</dt>
            <dd className="text-right text-[#17243B]">{r.value}</dd>
          </div>
        ))}
      </dl>

      <dl className="mt-[16px] flex flex-col gap-[12px] border-t border-[#E2E8F0] pt-[16px] text-[14px]">
        {paymentRows.map((r) => (
          <div key={r.label} className="flex justify-between gap-[16px]">
            <dt className="text-[#64748B]">{r.label}</dt>
            <dd className="text-right text-[#17243B]">{r.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-[16px] flex items-center justify-between border-t border-[#E2E8F0] pt-[16px]">
        <span className="text-[15px] font-bold text-[#17243B]">Total to pay</span>
        <span className="text-[24px] font-bold text-[#2563EB]">
          EGP {payment.deposit}
        </span>
      </div>
    </section>
  );
}