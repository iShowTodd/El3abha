import Button from "../../../Components/Button.jsx";
import FilterTabs from "../../../Components/FilterTabs.jsx";
import { FormField } from "../../../Components/Fields/FormField.jsx";
import InputField from "../../../Components/Fields/InputFields.jsx";
import Card from "../Components/Card.jsx";
import UsersOwnersLogic from "./UsersOwnersLogic.jsx";

const TABS = [
  "All accounts",
  "Users",
  "Owners",
  "Pending verification",
  "Suspended",
];

export default function UsersOwners() {
  const {
    tabs, total,
    activeTab, setActiveTab,
    search, setSearch,
    dateRange, setDateRange,
    visible, pendingOwner,
    restore, suspend, verifyOwner,
  } = UsersOwnersLogic({ tabs: TABS, defaultDateRange: "October 2026" });

  return (
    <div>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Users & owners</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage accounts, verify stadium owners and keep access appropriate.
          </p>
        </div>
        <Button className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white" title="Invite owner" />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <FormField label="Search" htmlFor="admin-users-search" variant="compact">
          <InputField
            id="admin-users-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email or account ID"
            className="w-full text-sm text-slate-700 outline-none"
          />
        </FormField>
        <FormField label="Date range" htmlFor="admin-users-date-range" variant="compact">
          <InputField
            id="admin-users-date-range"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            placeholder={"October 2026"}
            className="w-full text-sm text-slate-700 outline-none"
          />
        </FormField>
      </div>

      <FilterTabs
        items={tabs.map((tab) => ({ key: tab, label: tab }))}
        activeKey={activeTab}
        onChange={setActiveTab}
        className="mt-4"
        buttonClassName="h-[24px] px-3 text-xs font-medium"
      />

      <Card className="mt-4">
        <h2 className="text-sm font-semibold text-slate-900">Account directory</h2>

        <div className="mt-3">
          {visible.length === 0 && (
            <p className="py-6 text-center text-xs text-slate-500">No accounts found.</p>
          )}
          {visible.map((a) => (
            <div
              key={a.id}
              className="flex items-center justify-between border-b border-slate-200 py-3 text-xs last:border-b-0"
            >
              <div>
                <p className="text-slate-900">{a.name} · {a.id}</p>
                <p className="mt-0.5 text-slate-600">
                  {a.email} · {a.role} · {a.status}
                </p>
              </div>

              {a.status === "Suspended" ? (
                <Button
                  onClick={() => restore(a)}
                  className="font-medium text-green-600"
                  title="Restore"
                />
              ) : (
                <Button
                  onClick={() => suspend(a)}
                  className="font-medium text-red-600"
                  title="Suspend"
                />
              )}
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Showing {visible.length} of {total} accounts
        </p>
      </Card>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <Card>
          {pendingOwner ? (
            <>
              <h2 className="text-sm font-semibold text-slate-900">
                Owner verification · {pendingOwner.name}
              </h2>
              <span className="mt-3 inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                Awaiting review
              </span>
              <ul className="mt-3 space-y-3 text-xs text-slate-600">
                <li>Submitted · October 11, 2026</li>
                <li>Identity document · Uploaded · View PDF</li>
                <li>Venue ownership · Uploaded · View PDF</li>
              </ul>
              <div className="mt-4 flex gap-3">
                <Button
                  onClick={() => verifyOwner(pendingOwner.id)}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white"
                  title="Verify owner"
                />
                <Button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-900" title="Request documents" />
              </div>
            </>
          ) : (
            <>
              <h2 className="text-sm font-semibold text-slate-900">Owner verification</h2>
              <p className="mt-3 text-xs text-slate-500">
                No owners are waiting for verification.
              </p>
            </>
          )}
        </Card>

        <Card>
          <h2 className="text-sm font-semibold text-slate-900">Permission boundaries</h2>
          <p className="mt-3 text-xs text-slate-500">
            Users manage their own games. Owners manage only their owned
            stadiums. Admins moderate the platform.
          </p>
          <div className="mt-4 rounded-xl bg-blue-50 p-4 text-xs text-slate-600">
            <p className="font-semibold text-blue-600">Admin access is invitation-only</p>
            <p className="mt-2">
              Public accounts cannot be promoted through signup. Administrator
              invitations are managed in platform settings.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
