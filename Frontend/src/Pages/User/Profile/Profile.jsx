import { useAuth } from "../../../Context/Auth/AuthContext.js";
import GamesPlayed from "../../../Components/GamesPlayed/GamesPlayed.jsx";
import ProfileSidebar from "./ProfileSidebar.jsx";
import ProfilePersonalInfo from "./PersonalInfo/ProfilePersonalInfo.jsx";
import ProfileChangePassword from "./ChangePassword/ProfileChangePassword.jsx";
import ProfileDeleteAccount from "./DeleteAccount/ProfileDeleteAccount.jsx";
import useProfileLogic from "./ProfileLogic.jsx";

export default function Profile() {
  const { user: authUser, updateUser: updateAuthUser } = useAuth();

  const {
    user,
    updateUser,
    bookings,
    sections,
    activeSection,
    scrollToSection,
    handleSignOut,
    handlePickPhoto,
    goHelp,
    handleDeleteAccount,
  } = useProfileLogic({ authUser, updateAuthUser });

  return (
    <main className="w-full max-w-[1280px] mx-auto px-[16px] sm:px-[24px] lg:px-[36px] py-[24px] lg:py-[32px] grid grid-cols-1 gap-[24px] lg:grid-cols-[260px_minmax(0,1fr)] items-start">
      <ProfileSidebar
        user={user}
        sections={sections}
        activeSection={activeSection}
        onSelectSection={scrollToSection}
        onPickPhoto={handlePickPhoto}
        onHelp={goHelp}
        onSignOut={handleSignOut}
      />

      <div className="flex flex-col gap-[24px] min-w-0">
        <ProfilePersonalInfo user={user} updateUser={updateUser} />
        <ProfileChangePassword user={user} />
        <GamesPlayed bookings={bookings} />
        <ProfileDeleteAccount onDelete={handleDeleteAccount} />
      </div>
    </main>
  );
}