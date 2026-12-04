import { steps } from "./mainData.jsx";

function StepCard({ icon, title, text }) {
  return (
    <div className="rounded-[16px] border border-[#E2E8F0] bg-white p-[24px]">
      <img className="size-[28px] object-contain" alt="" src={icon} />
      <h3 className="mt-[16px] text-[18px] sm:text-[20px] font-bold text-[#17243B]">{title}</h3>
      <p className="mt-[8px] text-[14px] leading-[1.45] text-[#64748B]">{text}</p>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className="px-[16px] sm:px-[24px] lg:px-[64px] pt-[40px] sm:pt-[56px]">
      <div className="text-center">
        <h2 className="text-[26px] sm:text-[32px] lg:text-[34px] font-bold leading-[1.15] tracking-[-0.01em] text-[#17243B]">
          From “who's playing?” to game on.
        </h2>
        <p className="mt-[8px] text-[14px] sm:text-[15px] text-[#64748B]">
          Three simple steps. No back-and-forth phone calls.
        </p>
      </div>

      <div className="mt-[32px] sm:mt-[48px] grid grid-cols-1 md:grid-cols-3 gap-[16px] lg:gap-[24px]">
        {steps.map((s) => (
          <StepCard key={s.title} {...s} />
        ))}
      </div>
    </section>
  );
}
