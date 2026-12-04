import PasswordInput from "../../../../Components/Fields/PasswordInput.jsx";
import Button from "../../../../Components/Button.jsx";
import Title from "../../../../Components/Title.jsx";
import ProfileCard from "../ProfileCard.jsx";
import ProfileDeleteAccountLogic from "./ProfileDeleteAccountLogic.jsx";

function WarningText() {
  return (
    <p className="mt-[8px] text-[16px] text-[#C0353F]">
      Deleting your account is permanent. Your bookings, favorites, and data
      will be removed and can't be recovered.
    </p>
  );
}

export default function ProfileDeleteAccount({ onDelete }) {
  const {
    isOpen,
    openPanel,
    closePanel,
    password,
    changePassword,
    errorMessage,
    isDeleting,
    handleDelete,
  } = ProfileDeleteAccountLogic({ onDelete });

  return (
    <ProfileCard>
      {!isOpen ? (
        <div className="flex flex-col sm:flex-row sm:items-center gap-[16px] sm:gap-[32px]">
          <div className="flex-1">
            <Title title="Delete account" />
            <WarningText />
          </div>
          <Button
            type="button"
            title="Delete account"
            onClick={openPanel}
            others="h-[52px] px-[28px] justify-center rounded-[12px] border border-[#C0353F] text-[16px] font-bold text-[#C0353F] hover:bg-[#C0353F] hover:text-white transition-colors self-start sm:self-auto"
          />
        </div>
      ) : (
        <>
          <Title title="Delete account" />
          <WarningText />

          <div className="mt-[20px]">
            <PasswordInput
              label="Current password"
              value={password}
              onChange={changePassword}
              autoComplete="current-password"
              error={errorMessage}
              autoFocus
            />
          </div>

          {!errorMessage && (
            <p className="mt-[12px] px-[4px] text-[14px] text-[#64748B]">
              Enter your password to confirm it&apos;s you.
            </p>
          )}

          <div className="mt-[16px] flex justify-end gap-[12px]">
            <Button
              type="button"
              title="Cancel"
              onClick={closePanel}
              disabled={isDeleting}
              others="h-[52px] px-[28px] justify-center rounded-[12px] border border-[#E2E8F0] text-[16px] font-bold text-[#17243B] hover:text-[#2563EB] transition-colors disabled:opacity-60"
            />
            <Button
              type="button"
              title={isDeleting ? "Deleting…" : "Delete account"}
              onClick={handleDelete}
              disabled={!password || isDeleting}
              others="h-[52px] px-[28px] justify-center rounded-[12px] bg-[#C0353F] text-white text-[16px] font-bold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>
        </>
      )}
    </ProfileCard>
  );
}
