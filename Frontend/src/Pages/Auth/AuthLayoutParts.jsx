import { Link } from "react-router-dom";
import sideImage from "../../assets/images/authSide.png";

export function SidePanel() {
  return (
    <aside
      className="relative hidden w-[43%] shrink-0 bg-cover bg-center lg:block"
      style={{ backgroundImage: `url(${sideImage})` }}
    >
      <div className="absolute inset-0 bg-[#091226]/55" />
      <div className="absolute inset-x-[48px] top-[46%]">
        <h2 className="text-[48px] font-bold leading-[1.2] text-white">
          Great games. Better together.
        </h2>
        <p className="mt-[24px] text-[18px] leading-[1.3] text-white/90">
          Find your court, bring your team, and make time for the game you love.
        </p>
      </div>
    </aside>
  );
}

export function SwitchLink({ text, label, to }) {
  return (
    <p className="mt-[24px] text-center text-[14px] text-[#64748B]">
      {text}{" "}
      <Link to={to} className="text-[#2563EB] underline">
        {label}
      </Link>
    </p>
  );
}

export function AdminNote() {
  return (
    <p className="mt-[24px] rounded-[10px] bg-[#EFF6FF] px-[18px] py-[12px] text-[13px] font-medium text-[#2563EB]">
      If you are an admin, sign in using your admin email and password
    </p>
  );
}
