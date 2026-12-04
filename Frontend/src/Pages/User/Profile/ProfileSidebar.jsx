import { useRef } from "react";
import signOut from "../../../assets/icons/sign out.png";
import cameraIcon from "../../../assets/icons/Camera.svg";
import UserAvatar from "../../../Components/UserAvatar.jsx";
import Button from "../../../Components/Button.jsx";

const signOutIcon = (
  <img className="size-[20px] object-contain" alt="" src={signOut} />
);

function Avatar({ user, onPickFile, size = "large" }) {
  const inputRef = useRef(null);
  const big = size === "large";

  return (
    <div className="relative shrink-0 w-fit">
      <UserAvatar
        name={user.name}
        photo={user.photo}
        sizeClass={
          big
            ? "size-[100px] text-[36px]"
            : "size-[64px] sm:size-[80px] text-[22px] sm:text-[26px]"
        }
      />

      <Button
        onClick={() => inputRef.current?.click()}
        aria-label="Change profile photo"
        className={`absolute bg-white border border-[#E2E8F0] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity ${
          big
            ? "size-[38px] -bottom-[2px] -right-[2px]"
            : "size-[28px] sm:size-[32px] -bottom-[2px] -right-[2px]"
        }`}
        title={<img
          src={cameraIcon}
          className={`${big ? "size-[18px]" : "size-[14px]"} object-contain`}
        />}
      />

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          onPickFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </div>
  );
}

function SidebarItem({ icon, label, active, danger, onClick }) {
  return (
    <Button
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={`w-full flex items-center gap-[2px] py-[12px] text-[16px] text-left font-bold transition-colors ${
        active
          ? "text-[#2563EB] font-bold"
          : danger
            ? "text-[#C0353F] hover:opacity-80"
            : "text-[#17243B] hover:text-[#2563EB]"
      }`}
      title={
        <>
          {icon}
          {label}
        </>
      }
    />
  );
}

function Pill({ icon, label, active, danger, onClick }) {
  return (
    <Button
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={`shrink-0 flex items-center gap-[8px] h-[44px] px-[18px] rounded-full text-[15px] font-bold whitespace-nowrap transition-colors ${
        active
          ? "bg-[#EEF4FF] text-[#2563EB] font-bold"
          : danger
            ? "text-[#C0353F] hover:opacity-80"
            : "text-[#17243B] hover:text-[#2563EB]"
      }`}
      title={
        <>
          {icon}
          {label}
        </>
      }
    />
  );
}

export default function ProfileSidebar({
  user,
  sections,
  activeSection,
  onSelectSection,
  onPickPhoto,
  onHelp,
  onSignOut,
}) {
  return (
    <>
      <aside className="hidden lg:block bg-white rounded-[24px] border border-[#E2E8F0] p-[24px]">
        <Avatar user={user} onPickFile={onPickPhoto} />
        <p className="mt-[20px] text-[24px] font-bold text-[#17243B] leading-tight break-words">
          {user.name}
        </p>
        <p className="mt-[4px] text-[14px] text-[#64748B]">
          Member since {user.memberSince}
        </p>

        <nav className="mt-[20px] flex flex-col">
          {sections.map((s) => (
            <SidebarItem
              key={s.id}
              label={s.label}
              active={activeSection === s.id}
              onClick={() => onSelectSection(s.id)}
            />
          ))}
          <SidebarItem label="Help center" onClick={onHelp} />
          <SidebarItem
            icon={signOutIcon}
            label="Sign out"
            danger
            onClick={onSignOut}
          />
        </nav>
      </aside>

      <div className="lg:hidden bg-white rounded-[24px] border border-[#E2E8F0] p-[16px] sm:p-[24px]">
        <div className="flex items-center gap-[16px]">
          <Avatar user={user} onPickFile={onPickPhoto} size="small" />
          <div className="min-w-0">
            <p className="text-[22px] sm:text-[26px] font-bold text-[#17243B] leading-tight break-words">
              {user.name}
            </p>
            <p className="text-[14px] sm:text-[15px] text-[#64748B]">
              Member since {user.memberSince}
            </p>
          </div>
        </div>

        <div className="mt-[16px] flex gap-[8px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {sections.map((s) => (
            <Pill
              key={s.id}
              label={s.label}
              active={activeSection === s.id}
              onClick={() => onSelectSection(s.id)}
            />
          ))}
          <Pill label="Help center" onClick={onHelp} />
          <Pill
            icon={signOutIcon}
            label="Sign out"
            danger
            onClick={onSignOut}
          />
        </div>
      </div>
    </>
  );
}
