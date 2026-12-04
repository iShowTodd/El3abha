import { Link } from "react-router-dom";

export function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="text-[16px] font-semibold text-[#17243B] mb-[20px]">
        {title}
      </h3>
      <ul className="flex flex-col gap-[16px]">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              to={l.to}
              className="text-[14px] font-medium text-[#64748B] hover:text-[#2563EB] transition-colors"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ContactRow({ icon, text, href }) {
  return (
    <Link
      to={href}
      className="flex items-center gap-[12px] text-[14px] text-[#17243B] hover:text-[#2563EB] transition-colors"
    >
      <img className="size-[20px] object-contain" alt="" src={icon} />
      {text}
    </Link>
  );
}

export function SocialLink({ icon, href, label }) {
  return (
    <Link
      to={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="size-[44px] shrink-0 rounded-full border-[1.5px] border-[#2563EB] flex items-center justify-center hover:bg-[#EEF4FF] transition-colors"
    >
      <img className="size-[20px] object-contain" alt="" src={icon} />
    </Link>
  );
}