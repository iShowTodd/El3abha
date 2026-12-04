import Button from "../../../Components/Button.jsx";
import { FormField } from "../../../Components/Fields/FormField.jsx";
import InputField from "../../../Components/Fields/InputFields.jsx";
import SelectField from "../../../Components/Fields/SelectField.jsx";
import Card from "../Components/Card.jsx";
import StatCard from "../Components/StatCard.jsx";
import ReportsLogic from "./ReportsLogic.jsx";

const DEFAULT_REPORT_PERIOD = "October 1–11, 2026";
const ALL_SPORTS = "All sports";
const ALL_CITIES = "All cities";

export default function Reports() {
  const {
    stats, sportOptions, cityOptions,
    period, setPeriod,
    sport, setSport,
    city, setCity,
    visible, sportRows, exportReport,
  } = ReportsLogic({
    defaultPeriod: DEFAULT_REPORT_PERIOD,
    allSports: ALL_SPORTS,
    allCities: ALL_CITIES,
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Reports</h1>
      <p className="mt-1 text-sm text-slate-500">
        Understand platform performance and export decision-ready data.
      </p>

      <div className="mt-6 grid grid-cols-4 gap-4">
        <FormField
          label="Reporting period"
          htmlFor="admin-reporting-period"
          variant="compact"
        >
          <InputField
            id="admin-reporting-period"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="w-full text-sm text-slate-700 outline-none"
          />
        </FormField>
        <SelectField
          label="Sport"
          variant="compact"
            className="bg-white"
            value={sport}
            onChange={(e) => setSport(e.target.value)}
        >
            {sportOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
        </SelectField>
        <SelectField
          label="City"
          variant="compact"
            className="bg-white"
            value={city}
            onChange={(e) => setCity(e.target.value)}
        >
            {cityOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
        </SelectField>
        <Button
          onClick={exportReport}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 hover:bg-slate-50"
          title="Export report"
        />
      </div>

      <div className="mt-4 grid grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.label}
            value={stat.value}
            label={stat.label}
            note={stat.note}
          />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <Card>
          <h2 className="text-sm font-semibold text-slate-900">Daily sales revenue</h2>
          <div className="mt-4 h-24 w-48 rounded-lg bg-slate-100" />
        </Card>

        <Card>
          <h2 className="text-sm font-semibold text-slate-900">Bookings by sport</h2>
          <div className="mt-3">
            {sportRows.map((row) => (
              <div
                key={row.name}
                className="border-b border-slate-200 py-3 text-xs last:border-b-0"
              >
                <p className="text-slate-900">{row.name}</p>
                <p className="mt-0.5 text-slate-600">
                  {row.count} · {row.share}%
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-4">
        <h2 className="text-sm font-semibold text-slate-900">Top performing stadiums</h2>
        <div className="mt-3">
          {visible.length === 0 && (
            <p className="py-6 text-center text-xs text-slate-500">No stadiums found.</p>
          )}
          {visible.map((s) => (
            <div
              key={s.name}
              className="border-b border-slate-200 py-3 text-xs last:border-b-0"
            >
              <p className="text-slate-900">{s.name}</p>
              <p className="mt-0.5 text-slate-600">
                {s.owner} · {s.bookings} · EGP {s.revenue.toLocaleString()} · {s.occupancy}%
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Gross venue revenue includes confirmed upcoming games. Payout earnings
          include settled games only.
        </p>
      </Card>
    </div>
  );
}
