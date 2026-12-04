import { Link, useNavigate } from "react-router-dom";
import Button from "../../Components/Button.jsx";
import { FieldError } from "../../Components/Fields/FormField.jsx";
import { SidePanel, SwitchLink, AdminNote } from "./AuthLayoutParts.jsx";

import logo from "../../assets/icons/logo.png";
import backArrowIcon from "../../assets/icons/back.svg";

export default function AuthLayout({
  title,
  subtitle,
  children,
  actionLabel,
  onSubmit,
  submitting = false,
  error = "",
  switchText,
  switchLabel,
  switchTo,
  showAdminNote = false,
}) {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-white">
      <SidePanel />

      <main className="flex flex-1 items-center justify-center px-[16px] py-[32px] sm:px-[32px]">
        <div className="w-full max-w-[660px]">
          <div className="flex items-center justify-between">
            <Link to="/home">
              <img src={logo} alt="El3abha" className="h-[44px] object-contain" />
            </Link>
            <Button
              type="button"
              title="Back"
              image={backArrowIcon}
              imageClass="size-[16px]"
              onClick={() => navigate(-1)}
              others="flex-row-reverse text-[14px] text-[#64748B] hover:text-[#17243B]"
            />
          </div>

          <h1 className="mt-[40px] text-[32px] font-bold leading-[1.1] text-[#17243B] sm:text-[36px]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-[16px] text-[13px] text-[#64748B]">{subtitle}</p>
          )}

          <form
            onSubmit={onSubmit}
            noValidate
            className="mt-[32px] flex flex-col gap-[24px]"
          >
            {children}
            {error && <FieldError>{error}</FieldError>}
            <Button
              type="submit"
              title={submitting ? "Please wait..." : actionLabel}
              disabled={submitting}
              others="h-[48px] w-full justify-center rounded-[10px] bg-[#2563EB] text-[16px] font-bold text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
            />
          </form>

          {switchTo && (
            <SwitchLink text={switchText} label={switchLabel} to={switchTo} />
          )}
          {showAdminNote && <AdminNote />}
        </div>
      </main>
    </div>
  );
}