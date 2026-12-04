import logo from "../../assets/icons/logo.png";
import { useAuth } from "../../Context/Auth/AuthContext.js";

export default function LargeNav({ navigationAction = null }) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full h-19 bg-white border-b border-[#F0F0F0] grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 md:px-9">
      <div className="flex items-center gap-3 justify-self-start">
        {navigationAction}
        <img className="h-19 w-auto object-contain" alt="El3abha" src={logo} />
      </div>

      <span className="hidden md:block text-sm text-slate-500 truncate">
        {user?.name}
      </span>
    </header>
  );
}
