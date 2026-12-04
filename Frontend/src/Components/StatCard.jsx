export default function StatCard({ value, label, sub }) {
  return (
    <div className="rounded-[20px] border border-[#E2E8F0] bg-white p-[16px] sm:p-[24px]">
      <p className="text-[32px] sm:text-[40px] font-bold leading-none text-[#17243B]">
        {value}
      </p>
      <p className="mt-[16px] sm:mt-[20px] text-[12px] sm:text-[14px] leading-[1.35] text-[#64748B]">
        {label}
        <span className="block">{sub}</span>
      </p>
    </div>
  );
}
