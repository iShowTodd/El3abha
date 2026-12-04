import { useNavigate } from "react-router-dom";
import Button from "../../Components/Button.jsx";
import { audiences } from "./mainData.jsx";

const variants = {
  outline: {
    card: "border border-[#2563EB] bg-white",
    title: "text-[#2563EB]",
    text: "text-[#52627A]",
    note: "text-[#52627A]",
  },
  filled: {
    card: "bg-[#2563EB]",
    title: "text-white",
    text: "text-[#DBEAFE]",
    note: "text-[#DBEAFE]",
  },
};

function AudienceCard({ variant, title, text, cta, note }) {
  const navigate = useNavigate();
  const v = variants[variant];

  return (
    <div className={`flex flex-col items-start gap-[16px] rounded-[16px] p-[24px] sm:p-[32px] ${v.card}`}>
      <h3 className={`text-[24px] sm:text-[28px] font-bold leading-[1.15] ${v.title}`}>{title}</h3>
      <p className={`text-[14px] sm:text-[15px] leading-[1.45] ${v.text}`}>{text}</p>
      <Button
        title={cta.label}
        onClick={() => navigate(cta.to, cta.state ? { state: cta.state } : undefined)}
        others="h-[46px] justify-center rounded-[10px] border border-[#E2E8F0] bg-white px-[18px] text-[14px] font-semibold text-[#17243B] hover:bg-[#DDEEFF] transition-colors"
      />
      <p className={`text-[12px] ${v.note}`}>{note}</p>
    </div>
  );
}

export default function AudienceSection() {
  return (
    <section className="px-[16px] sm:px-[24px] lg:px-[64px] pt-[32px] sm:pt-[48px] pb-[40px] sm:pb-[56px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[16px] lg:gap-[24px]">
        {audiences.map((a) => (
          <AudienceCard key={a.title} {...a} />
        ))}
      </div>
    </section>
  );
}
