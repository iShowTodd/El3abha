import { Link } from "react-router-dom";
import StatCard from "../Components/StatCard.jsx";
import Card from "../Components/Card.jsx";
import { getOverviewData } from "../../../services/adminService.js";
import { ADMIN_ROUTES } from "../adminRoutes.js";

// Overview has no state or interaction logic, so it reads straight from the service layer.
export default function Overview() {
  const { stats, actions, activity } = getOverviewData();

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Overview</h1>
      <p className="mt-1 text-sm text-slate-500">
        Platform health, moderation and growth at a glance.
      </p>

      <div className="mt-6 grid grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.label}
            value={stat.value}
            label={stat.label}
            note={stat.note}
          />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        <Card className="col-span-2">
          <h2 className="text-sm font-semibold text-slate-900">
            Platform booking activity
          </h2>
          <p className="mt-4 text-3xl font-semibold text-slate-900">
            EGP 770,400
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Gross venue booking value · October
          </p>
          <div className="mt-4 h-24 w-40 rounded-lg bg-slate-100" />
        </Card>

        <div className="space-y-4">
          <Card>
            <h2 className="text-sm font-semibold text-slate-900">
              Action required
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              {actions.map((item) => (
                <li key={item.label}>
                  <Link to={ADMIN_ROUTES[item.routeKey]} className="hover:text-blue-600">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to={ADMIN_ROUTES.approvals}
              className="mt-4 block w-full rounded-lg bg-blue-600 py-2 text-center text-xs font-medium text-white"
            >
              Review approvals
            </Link>
          </Card>

          <div className="rounded-xl bg-green-50 p-4 text-xs text-slate-600">
            <p className="font-semibold text-green-700">
              Platform operating normally
            </p>
            <p className="mt-2">
              Payments, booking confirmations and email notifications are
              healthy. Updated October 11 at 4:45 PM.
            </p>
          </div>
        </div>
      </div>

      <Card className="mt-4">
        <h2 className="text-sm font-semibold text-slate-900">
          Recent platform activity
        </h2>

        <div className="mt-3">
          {activity.map((item) => (
            <div
              key={item.event}
              className="flex items-center justify-between border-b border-slate-200 py-3 text-xs last:border-b-0"
            >
              <div>
                <p className="text-slate-900">{item.event}</p>
                <p className="mt-0.5 text-slate-600">{item.details}</p>
              </div>
              <Link
                to={ADMIN_ROUTES[item.routeKey]}
                className="font-medium text-blue-600 hover:underline"
              >
                {item.actionLabel}
              </Link>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
