import Button from "./Button.jsx";

export default function Header({ as: Heading = "h1", title, subtitle, button, buttonWrapperClassName = "" }) {
  return (
    <>
      <div className="flex items-start justify-between gap-[16px]">
        <Heading className="text-[28px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.1] tracking-[-0.01em] text-[#17243B]">
          {title}
        </Heading>

        {button && (
          <div className={`shrink-0 ${buttonWrapperClassName}`.trim()}>
            <Button
              others="h-[40px] rounded-[10px] border border-[#E2E8F0] bg-white px-[16px] text-[14px] font-bold text-[#17243B] hover:bg-[#F8FAFC]"
              {...button}
            />
          </div>
        )}
      </div>

      {subtitle && (
        <div className="mt-[12px] text-[14px] sm:text-[15px] text-[#64748B]">
          {subtitle}
        </div>
      )}
    </>
  );
}
