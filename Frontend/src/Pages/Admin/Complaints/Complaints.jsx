import Button from "../../../Components/Button.jsx";
import FilterTabs from "../../../Components/FilterTabs.jsx";
import { FormField } from "../../../Components/Fields/FormField.jsx";
import InputField from "../../../Components/Fields/InputFields.jsx";
import SelectField from "../../../Components/Fields/SelectField.jsx";
import Card from "../Components/Card.jsx";
import ComplaintsLogic from "./ComplaintsLogic.jsx";

const TABS = ["Open", "In review", "Resolved"];

export default function Complaints() {
  const {
    tabs, admins, resolutionTypes,
    activeTab, setActiveTab,
    search, setSearch,
    dateRange, setDateRange,
    selected, visible, message,
    count, update, selectCase, sendUpdate, markResolved, contactOwner,
  } = ComplaintsLogic({ tabs: TABS, defaultDateRange: "October 2026" });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Complaints</h1>
      <p className="mt-1 text-sm text-slate-500">
        Resolve player and owner concerns with a clear, fair audit trail.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <FormField label="Search" htmlFor="admin-complaints-search" variant="compact">
          <InputField
            id="admin-complaints-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search case, player or stadium"
            className="w-full text-sm text-slate-700 outline-none"
          />
        </FormField>
        <FormField label="Date range" htmlFor="admin-complaints-date-range" variant="compact">
          <InputField
            id="admin-complaints-date-range"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="w-full text-sm text-slate-700 outline-none"
          />
        </FormField>
      </div>

      <FilterTabs
        items={tabs.map((tab) => ({ key: tab, label: tab, count: count(tab) }))}
        activeKey={activeTab}
        onChange={setActiveTab}
        className="mt-4"
        buttonClassName="h-[24px] px-3 text-xs font-medium"
      />

      <Card className="mt-4">
        <h2 className="text-sm font-semibold text-slate-900">Complaint queue</h2>
        <div className="mt-3">
          {visible.length === 0 && (
            <p className="py-6 text-center text-xs text-slate-500">No complaints found.</p>
          )}
          {visible.map((c) => (
            <div
              key={c.id}
              className="flex items-center justify-between border-b border-slate-200 py-3 text-xs last:border-b-0"
            >
              <div>
                <p className="text-slate-900">{c.id} · {c.issue}</p>
                <p className="mt-0.5 text-slate-600">
                  {c.reporter} · {c.stadium} · {c.priority} · {c.status}
                </p>
              </div>
              <Button
                title={c.status === "Resolved" ? "View resolution" : "Review case"}
                onClick={() => selectCase(c.id)}
                className="font-medium text-blue-600"
              />
            </div>
          ))}
        </div>
      </Card>

      {selected && (
        <div className="mt-4 grid grid-cols-2 gap-4">
          <Card>
            <h2 className="text-sm font-semibold text-slate-900">
              Case {selected.id} · {selected.issue}
            </h2>
            <span className="mt-3 inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
              {selected.status} · {selected.priority} priority
            </span>
            <p className="mt-3 text-xs text-slate-700">Reported · {selected.reported}</p>

            <p className="mt-4 text-xs font-semibold text-slate-900">Player's message</p>
            <p className="mt-1 text-xs italic text-slate-600">"{selected.message}"</p>

            <p className="mt-4 text-xs font-semibold text-slate-900">Case timeline</p>
            <ul className="mt-1 space-y-1 text-xs text-slate-600">
              {selected.timeline.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>

            <Button
              title="Contact owner"
              onClick={contactOwner}
              className="mt-4 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-900"
            />
          </Card>

          <Card>
            <h2 className="text-sm font-semibold text-slate-900">Resolve complaint</h2>

            <SelectField
              label="Assign to"
              variant="compact"
              className="mt-4"
                value={selected.assignTo}
                onChange={(e) => update(selected.id, { assignTo: e.target.value })}
            >
                {admins.map((a) => (
                  <option key={a}>{a}</option>
                ))}
            </SelectField>

            <SelectField
              label="Resolution type"
              variant="compact"
              className="mt-3"
                value={selected.resolution}
                onChange={(e) => update(selected.id, { resolution: e.target.value })}
            >
                {resolutionTypes.map((r) => (
                  <option key={r}>{r}</option>
                ))}
            </SelectField>

            <FormField
              label="Message to player"
              htmlFor="admin-complaint-reply"
              variant="compact"
              className="mt-3"
            >
              <InputField
                id="admin-complaint-reply"
                value={selected.reply}
                onChange={(e) => update(selected.id, { reply: e.target.value })}
                rows={2}
                className="w-full text-sm text-slate-700 outline-none"
              />
            </FormField>

            <FormField
              label="Internal note"
              htmlFor="admin-complaint-note"
              variant="compact"
              className="mt-3"
            >
              <InputField
                id="admin-complaint-note"
                value={selected.note}
                onChange={(e) => update(selected.id, { note: e.target.value })}
                rows={2}
                className="w-full text-sm text-slate-700 outline-none"
              />
            </FormField>

            <div className="mt-4 flex items-center gap-3">
              <Button
                title="Send update"
                onClick={sendUpdate}
                disabled={selected.reply.trim() === ""}
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white disabled:opacity-40"
              />
              <Button
                title="Mark resolved"
                onClick={markResolved}
                disabled={selected.status === "Resolved"}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-900 disabled:opacity-40"
              />
              {message && <p className="text-xs text-green-700">{message}</p>}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
