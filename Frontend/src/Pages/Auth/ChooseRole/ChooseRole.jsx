import AuthLayout from "../AuthLayout.jsx";
import RoleOption from "./RoleOption.jsx";
import useChooseRole from "./ChooseRoleLogic.jsx";

import userIcon from "../../../assets/icons/user.svg";
import stadiumIcon from "../../../assets/icons/stadium.svg";

export default function ChooseRole() {
  const { role, setRole, handleSubmit } = useChooseRole();

  return (
    <AuthLayout
      title="Choose your role"
      subtitle="Tell us how you'll use El3abha"
      actionLabel="Continue"
      onSubmit={handleSubmit}
      switchText="Already have an account?"
      switchLabel="Sign in"
      switchTo="/login"
      showAdminNote
    >
      <div role="radiogroup" aria-label="Role" className="flex flex-col gap-[16px]">
        <RoleOption icon={userIcon} label="I'm a player" selected={role === "user"} onSelect={() => setRole("user")} />
        <RoleOption icon={stadiumIcon} label="I own a stadium" selected={role === "owner"} onSelect={() => setRole("owner")} />
      </div>
    </AuthLayout>
  );
}
