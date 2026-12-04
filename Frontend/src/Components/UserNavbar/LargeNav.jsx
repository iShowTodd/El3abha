import { NavLink } from "react-router-dom";
import UserAvatar from "../../Components/UserAvatar.jsx";
import ProfileCard from "./ProfileCard.jsx";
import Button from "../Button.jsx";

import logo from "../../assets/icons/logo.png";
import notificationIcon from "../../assets/icons/notifications.svg";
import signOutIcon from "../../assets/icons/sign out.png";

export default function LargeNav({ pages, user, menuOpen, menuRef, onToggleMenu, onGoTo, onSignOut }) {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-[#2563EB] transition-colors"
      : "hover:text-[#2563EB] transition-colors";

  return (
    <header className="sticky top-0 z-50 w-full h-19 bg-white border-b border-[#F0F0F0] flex items-center justify-between gap-[16px] px-[36px]">
      <img
        className="h-19 w-auto flex items-center object-contain shrink-0"
        alt="El3abha"
        src={logo}
      />

      <nav className="flex items-center gap-[24px] text-[#17243B] text-[16px] font-semibold">
        {pages.map((page) => (
          <NavLink
            key={page.to}
            to={page.to}
            end={page.label === "Home"}
            className={linkClass}
          >
            {page.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center pr-[30px]">
        {user ? (
          <div ref={menuRef} className="relative flex items-center gap-[12px]">
            <img
              className="size-[25px] object-contain"
              src={notificationIcon}
            />

            <Button
              onClick={onToggleMenu}
              aria-expanded={menuOpen}
              className="rounded-full hover:opacity-90 transition-opacity"
              title={<UserAvatar
                name={user.name}
                photo={user.photo}
                sizeClass="size-[40px] text-[12px]"
                bgClass="bg-[#d2e2fd]"
              />}
            />

            {menuOpen && (
              <div className="absolute right-0 top-[52px] w-[300px] bg-white rounded-[16px] border border-[#E2E8F0] shadow-lg p-[20px]">
                <ProfileCard
                  userInfo={user}
                  onClick={() => onGoTo("/profile")}
                />

                <Button
                  title="Help center"
                  onClick={() => onGoTo("/contact_us")}
                  others="w-full py-[14px] text-[16px] text-[#17243B] border-b border-[#E2E8F0] hover:text-[#2563EB] transition-colors"
                />

                <Button
                  title="Sign out"
                  onClick={onSignOut}
                  image={signOutIcon}
                  imageClass="size-[20px] object-contain"
                  others="w-full pt-[14px] text-[16px] text-[#C0353F] hover:opacity-80 transition-opacity"
                />
              </div>
            )}
          </div>
        ) : (
          <Button
            title="Sign in"
            onClick={() => onGoTo("/login")}
            others="justify-center w-[146px] h-[42px] bg-[#2563EB] text-[14px] font-bold text-white rounded-[10px] border-2 border-[#2563EB] hover:bg-white hover:text-[#2563EB] transition-colors"
          />
        )}
      </div>
    </header>
  );
}
