import { NavLink } from "react-router-dom";
import logo from "../../assets/icons/logo.png";
import notificationIcon from "../../assets/icons/notifications.svg";
import signOutIcon from "../../assets/icons/sign out.png";
import menuIcon from "../../assets/icons/menu.png";
import closeIcon from "../../assets/icons/close.png";
import Button from "../Button.jsx";

import ProfileCard from "./ProfileCard.jsx";

export default function SmallNav({
  pages,
  user,
  headerRef,
  mobileOpen,
  onToggleMobile,
  onCloseMobile,
  onGoTo,
  onSignOut,
}) {
  const linkClass = ({ isActive }) =>
    `block py-[14px] sm:py-[16px] text-[16px] sm:text-[17px] border-b border-[#E2E8F0] transition-colors ${
      isActive ? "text-[#2563EB] font-bold" : "text-[#17243B]"
    }`;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full h-19 bg-white border-b border-[#F0F0F0] flex items-center justify-between gap-[16px] px-[16px] sm:px-[24px]"
    >
      <img
        className="h-19 w-auto flex items-center object-contain shrink-0"
        alt="El3abha"
        src={logo}
      />

      <div className="flex items-center gap-[20px]">
        {user && (
          <img className="size-[25px] object-contain" src={notificationIcon} />
        )}

        <Button
          onClick={onToggleMobile}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          title={<img
            className="size-[28px] object-contain"
            src={mobileOpen ? closeIcon : menuIcon}
          />}
        />
      </div>

      {mobileOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-[#E2E8F0] shadow-lg px-[16px] sm:px-[24px] pb-[24px] max-h-[calc(100vh-76px)] overflow-y-auto">
          {user && (
            <ProfileCard
              userInfo={user}
              onClick={() => onGoTo("/profile")}
              large
            />
          )}

          {pages.map((page) => (
            <NavLink
              key={page.to}
              to={page.to}
              end={page.label === "Home"}
              onClick={onCloseMobile}
              className={linkClass}
            >
              {page.label}
            </NavLink>
          ))}

          {user && (
            <Button
              title="Help center"
              onClick={() => onGoTo("/contact_us")}
              others={`w-full py-[14px] sm:py-[16px] text-[16px] sm:text-[17px] text-[#17243B] ${
                user ? "border-b border-[#E2E8F0]" : ""
              }`}
            />
          )}

          {user ? (
            <Button
              title="Sign out"
              onClick={onSignOut}
              image={signOutIcon}
              imageClass="size-[22px] object-contain"
              others="w-full pt-[14px] sm:pt-[16px] text-[16px] sm:text-[17px] text-[#C0353F]"
            />
          ) : (
            <Button
              title="Sign in"
              onClick={() => onGoTo("/login")}
              others="justify-center w-full h-[56px] mt-[8px] bg-[#2563EB] text-white text-[16px] font-bold rounded-[16px]"
            />
          )}
        </div>
      )}
    </header>
  );
}
