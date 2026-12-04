import { useNavigate } from "react-router-dom";
import Button from "../../../Components/Button.jsx";

export default function HomeHero({ image, title, subtitle, primaryAction, secondaryAction }) {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-[#0F1B33]">
      <div className="px-[16px] sm:px-[24px] lg:px-[64px] py-[40px] lg:py-[48px] grid grid-cols-1 lg:grid-cols-2 gap-[32px] lg:gap-[48px] items-center">
        <div className="flex flex-col gap-[20px] lg:gap-[24px]">
          <h1 className="text-[42px] sm:text-[40px] lg:text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-white">
            {title}
          </h1>

          <p className="max-w-[620px] text-[15px] sm:text-[14px] lg:text-[16px] leading-[1.45] text-[#CBD5E1]">
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-[12px]">
            <Button
              title={primaryAction.label}
              onClick={() => navigate(primaryAction.to)}
              others="h-[46px] justify-center rounded-[10px] bg-[#2563EB] px-[18px] text-[14px] font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
            />
            <Button
              title={secondaryAction.label}
              onClick={() => navigate(secondaryAction.to)}
              others="h-[46px] justify-center rounded-[10px] border border-white px-[18px] text-[14px] font-semibold text-white hover:bg-white/10 transition-colors"
            />
          </div>
        </div>

        <img
          className="w-full max-w-[580px] aspect-[580/370] rounded-[24px] object-cover lg:justify-self-end"
          alt=""
          src={image}
        />
      </div>
    </section>
  );
}
