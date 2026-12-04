import Button from "../../../Components/Button.jsx";
import FilterTabs from "../../../Components/FilterTabs.jsx";
import { FormField } from "../../../Components/Fields/FormField.jsx";
import InputField from "../../../Components/Fields/InputFields.jsx";
import SelectField from "../../../Components/Fields/SelectField.jsx";
import Card from "../Components/Card.jsx";
import LoadState from "../Components/LoadState.jsx";
import UsersOwnersLogic from "./UsersOwnersLogic.jsx";
import { lastMonths } from "../../../api/catalog.js";

const TABS = [
  { key: "all", label: "All accounts" },
  { key: "players", label: "Players" },
  { key: "owners", label: "Owners" },
  { key: "suspended", label: "Suspended" },
];
const ROLE_LABEL = { PLAYER: "Player", OWNER: "Stadium owner" };
const MONTHS = lastMonths(12);

export default function UsersOwners() {
  const {
    accounts, error, reload,
    activeTab, setActiveTab,
    search, setSearch,
    joined, setJoined,
    visible, count,
    busyId, actionError,
    restore, suspend,
  } = UsersOwnersLogic({ tabs: TABS });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Users & owners</h1>
      <p className="mt-1 text-sm text-slate-500">
        Manage accounts and keep access appropriate.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <FormField label="Search" htmlFor="admin-users-search" variant="compact">
          <InputField
            id="admin-users-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email or account ID (U-0012)"
            className="w-full text-sm text-slate-700 outline-none"
          />
        </FormField>
        <SelectField label="Joined" variant="compact" value={joined} onChange={(e) => setJoined(e.target.value)}>
          <option value="">Any time</option>
          {MONTHS.map((m) => (
            <option key={m.value} value={m.value}>{m.label}</option>
          ))}
        </SelectField>
      </div>

      <FilterTabs
        items={TABS.map((tab) => ({ ...tab, count: accounts ? count(tab.key) : undefined }))}
        activeKey={activeTab}
        onChange={setActiveTab}
        className="mt-4"
        buttonClassName="h-[24px] px-3 text-xs font-medium"
      />

      <Card className="mt-4">
        <h2 className="text-sm font-semibold text-slate-900">Account directory</h2>
        {actionError && <p role="alert" className="mt-3 text-xs text-red-600">{actionError}</p>}

        {!accounts ? (
          <div className="mt-3">
            <LoadState error={error} onRetry={reload} />
          </div>
        ) : (
          <>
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
                    <p className="text-slate-900">{a.name} · {a.accountCode}</p>
                    <p className="mt-0.5 text-slate-600">
                      {a.email} · {ROLE_LABEL[a.role]} · {a.status === "suspended" ? "Suspended" : "Active"}
                    </p>
                  </div>

                  {a.status === "suspended" ? (
                    <Button
                      onClick={() => restore(a)}
                      disabled={busyId === a.id}
                      className="font-medium text-green-600 disabled:opacity-40"
                      title="Restore"
                    />
                  ) : (
                    <Button
                      onClick={() => suspend(a)}
                      disabled={busyId === a.id}
                      className="font-medium text-red-600 disabled:opacity-40"
                      title="Suspend"
                    />
                  )}
                </div>
              ))}
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Showing {visible.length} of {accounts.length} accounts
            </p>
          </>
        )}
      </Card>

      <Card className="mt-4">
        <h2 className="text-sm font-semibold text-slate-900">Permission boundaries</h2>
        <p className="mt-3 text-xs text-slate-500">
          Players manage their own games. Owners manage only their own stadiums. Admins moderate the platform.
          Suspending an owner also pauses their stadiums; after a restore the owner resumes them.
        </p>
        <div className="mt-4 rounded-xl bg-blue-50 p-4 text-xs text-slate-600">
          <p className="font-semibold text-blue-600">Admin access can’t be requested</p>
          <p className="mt-2">
            Public sign up creates player or owner accounts only. Admin accounts are created on the server.
          </p>
        </div>
      </Card>
    </div>
  );
}
