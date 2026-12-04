import mailIcon from "../../assets/icons/email.svg";
import phoneIcon from "../../assets/icons/phone.svg";
import { FooterColumn, ContactRow, SocialLink } from "./FooterParts.jsx";
import { exploreLinks, supportLinks, contact, socials } from "./FooterData.js";

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-[#E2E8F0]">
      <div className="px-[16px] sm:px-[24px] lg:px-[36px] pt-[48px] pb-[40px] grid grid-cols-2 gap-x-[24px] gap-y-[40px] md:grid-cols-[1.3fr_1fr_1fr_1.3fr] md:gap-x-[24px] xl:gap-x-[40px]">
        <div className="order-1 col-span-2 md:col-span-1">
          <h2 className="text-[28px] sm:text-[32px] font-bold text-[#2563EB] leading-none mb-[16px]">
            El3abha
          </h2>
          <p className="md:max-w-[280px] lg:max-w-[320px] text-[14px] sm:text-[16px] leading-[1.4] text-[#64748B] font-medium">
            Find a stadium, pick a time, and book your game in a few taps.
            Whatever you play, you'll find it here.
          </p>
        </div>

        <div className="order-2 md:order-4 col-span-2 md:col-span-1 flex flex-wrap items-center justify-between gap-[16px] md:flex-nowrap md:flex-col md:items-start md:justify-start md:gap-[24px]">
          <div className="flex flex-col gap-[12px]">
            <ContactRow
              icon={mailIcon}
              text={contact.email}
              href={`mailto:${contact.email}`}
            />
            <ContactRow
              icon={phoneIcon}
              text={contact.phone}
              href={`tel:${contact.phone}`}
            />
          </div>

          <div className="flex items-center gap-[8px] md:gap-[10px]">
            {socials.map((s) => (
              <SocialLink key={s.label} {...s} />
            ))}
          </div>
        </div>

        <div className="order-3 col-span-1">
          <FooterColumn title="Support" links={supportLinks} />
        </div>

        <div className="order-4 md:order-2 col-span-1">
          <FooterColumn title="Explore" links={exploreLinks} />
        </div>
      </div>

      <div className="border-t border-[#E2E8F0] px-[16px] py-[24px] text-center text-[13px] sm:text-[14px] text-[#64748B]">
        © 2026 El3abha · All rights reserved
      </div>
    </footer>
  );
}