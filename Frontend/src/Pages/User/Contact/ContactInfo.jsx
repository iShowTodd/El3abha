import { Link } from "react-router-dom";
import mailIcon from "../../../assets/icons/email.svg";
import phoneIcon from "../../../assets/icons/phone.svg";
import { contact, socials, infoCards } from "../../../Data/ContactData.js";

function ContactRow({ icon, text }) {
  return (
    <div className="flex items-center gap-[12px] text-[16px] sm:text-[18px] font-medium text-[#2563EB]">
      <img className="size-[22px] sm:size-[24px] shrink-0 object-contain" alt="" src={icon} />
      {text}
    </div>
  );
}

function InfoCard({ label, value }) {
  return (
    <div className="min-w-0 p-[16px] lg:p-[20px] rounded-[16px] bg-white border border-[#E2E8F0] flex flex-col gap-[4px] lg:gap-[6px]">
      <span className="text-[13px] lg:text-[14px] font-semibold text-[#2563EB]">{label}</span>
      <span className="text-[15px] lg:text-[17px] font-semibold text-[#17243B]">{value}</span>
    </div>
  );
}

function SocialLink({ icon, href, label }) {
  return (
    <Link
      to={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="size-[44px] sm:size-[48px] shrink-0 rounded-full border-[1.5px] border-[#2563EB] flex items-center justify-center hover:bg-[#EEF4FF] transition-colors"
    >
      <img className="size-[20px] sm:size-[22px] object-contain" alt="" src={icon} />
    </Link>
  );
}

export default function ContactInfo() {
  return (
    <div className="flex flex-col gap-[24px] lg:gap-[32px]">
      <div className="flex flex-col gap-[10px] lg:gap-[12px]">
        <h2 className="text-[22px] sm:text-[26px] lg:text-[30px] leading-[1.15] font-bold tracking-[-0.01em] text-[#17243B]">
          Contact Information
        </h2>
        <p className="max-w-[520px] text-[14px] lg:text-[16px] leading-[1.55] text-[#52627A]">
          <strong className="text-[#68768C]">We&apos;re here to help.</strong> Questions
          about a booking, a stadium, or your account? Send us a message and our
          team will get back to you within 24 hours.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row lg:flex-col gap-[14px] sm:gap-[32px] lg:gap-[16px]">
        <ContactRow icon={mailIcon} text={contact.email} />
        <ContactRow icon={phoneIcon} text={contact.phone} />
      </div>

      <div className="grid grid-cols-2 gap-[12px] lg:gap-[16px]">
        {infoCards.map((c) => (
          <InfoCard key={c.label} {...c} />
        ))}
      </div>

      <div className="flex flex-col gap-[14px] lg:gap-[16px]">
        <h3 className="text-[18px] lg:text-[22px] font-semibold text-[#52627A]">
          Follow us on social media
        </h3>
        <div className="flex items-center gap-[10px] lg:gap-[12px]">
          {socials.map((s) => (
            <SocialLink key={s.label} {...s} />
          ))}
        </div>
      </div>
    </div>
  );
}
