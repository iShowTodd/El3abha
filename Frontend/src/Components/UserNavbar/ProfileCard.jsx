import UserAvatar from "../UserAvatar.jsx";
import Button from "../Button.jsx";

export default function ProfileCard({ userInfo, onClick, large = false }) {
  return (
    <Button
      onClick={onClick}
      className={`w-full flex items-center gap-[16px] border-b border-[#E2E8F0] text-left hover:opacity-80 transition-opacity ${
        large ? "py-[20px]" : "pb-[16px]"
      }`}
      title={
        <>
          <UserAvatar
            name={userInfo.name}
            photo={userInfo.photo}
            sizeClass={
              large ? "size-[56px] text-[18px]" : "size-[48px] text-[16px]"
            }
          />
          <div>
            <p
              className={`font-bold text-[#17243B] leading-tight ${
                large ? "text-[18px] sm:text-[20px]" : "text-[18px]"
              }`}
            >
              {userInfo.name}
            </p>
            <p
              className={`text-[#64748B] ${
                large ? "text-[13px] sm:text-[14px]" : "text-[13px]"
              }`}
            >
              Member since {userInfo.memberSince}
            </p>
          </div>
        </>
      }
    />
  );
}
