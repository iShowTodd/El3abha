import FilterTabs from "../../../Components/FilterTabs.jsx";
import { FormField } from "../../../Components/Fields/FormField.jsx";
import InputField from "../../../Components/Fields/InputFields.jsx";
import Card from "../Components/Card.jsx";
import BookingsLogic from "./BookingsLogic.jsx";

const TABS = ["All", "Confirmed", "Completed", "Cancelled"];

export default function Bookings() {
  const { tabs, dateRange, monthTotal, activeTab, setActiveTab, search, setSearch, visibleBookings } =
    BookingsLogic({ tabs: TABS, defaultDateRange: "October 2026" });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Bookings</h1>
      <p className="mt-1 text-sm text-slate-500">
        Platform-wide booking oversight, and payment status.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <FormField label="Search" htmlFor="admin-bookings-search" variant="compact">
          <InputField
            id="admin-bookings-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search bookings, names or IDs"
            className="w-full text-sm text-slate-700 outline-none"
          />
        </FormField>
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
          <p className="text-[11px] text-slate-500">Date range</p>
          <p className="text-sm text-slate-700">{dateRange}</p>
        </div>
      </div>

      <FilterTabs
        items={tabs.map((tab) => ({ key: tab, label: tab }))}
        activeKey={activeTab}
        onChange={setActiveTab}
        className="mt-4"
        buttonClassName="h-[24px] px-3 text-xs font-medium"
      />

      <Card className="mt-4">
        <h2 className="text-sm font-semibold text-slate-900">
          All platform bookings
        </h2>

        <div className="mt-3">
          {visibleBookings.length === 0 && (
            <p className="py-6 text-center text-xs text-slate-500">
              No bookings found.
            </p>
          )}
          {visibleBookings.map((b) => (
            <div
              key={b.id}
              className="border-b border-slate-200 py-3 text-xs last:border-b-0"
            >
              <p className="text-slate-900">
                {b.id} · {b.player}
              </p>
              <p className="mt-0.5 text-slate-600">
                {b.stadium} · {b.owner} · {b.slot} · {b.price && `${b.price} · `}
                {b.status}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Showing {visibleBookings.length} of {monthTotal} October bookings
        </p>
      </Card>
    </div>
  );
}
