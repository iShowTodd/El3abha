import { NavLink } from "react-router-dom";
import Button from "../../../Components/Button.jsx";
import useSignOut from "../../../Hooks/useSignOut.jsx";
import { ADMIN_ROUTES } from "../adminRoutes.js";

const links = [
  { label: "Overview", to: ADMIN_ROUTES.overview },
  { label: "Users & owners", to: ADMIN_ROUTES.users },
  { label: "Stadium approvals", to: ADMIN_ROUTES.approvals },
  { label: "Bookings", to: ADMIN_ROUTES.bookings },
  { label: "Sports categories", to: ADMIN_ROUTES.categories },
  { label: "Complaints", to: ADMIN_ROUTES.complaints },
  { label: "Reports", to: ADMIN_ROUTES.reports },
  { label: "Settings", to: ADMIN_ROUTES.settings },
];

const itemClass = "block py-[10px] text-sm transition-colors hover:text-blue-600";

export default function Sidebar() {
  const signOut = useSignOut();

  return (
    <aside className="w-60 shrink-0 min-h-[calc(100vh-4.75rem)] bg-white border-r border-[#F0F0F0] px-6 py-6">
      <h2 className="mb-6 text-xs font-bold uppercase text-slate-500">
        Platform control
      </h2>

      <nav className="flex flex-col">
        {links.map(({ label, to }) => (
          <NavLink
            key={to}
            to={to}
            end={to === ADMIN_ROUTES.overview}
            className={({ isActive }) =>
              `${itemClass} ${isActive ? "text-blue-600" : "text-slate-500"}`
            }
          >
            {label}
          </NavLink>
        ))}

        <Button
          type="button"
          onClick={signOut}
          className={`${itemClass} text-left text-slate-500 cursor-pointer`}
          title="Sign out"
        />
      </nav>
    </aside>
  );
}