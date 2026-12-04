import Button from "../../../Components/Button.jsx";
import FilterTabs from "../../../Components/FilterTabs.jsx";
import { FormField } from "../../../Components/Fields/FormField.jsx";
import InputField from "../../../Components/Fields/InputFields.jsx";
import CheckboxField from "../../../Components/Fields/CheckboxField.jsx";
import Card from "../Components/Card.jsx";
import StadiumApprovalsLogic from "./StadiumApprovalsLogic.jsx";

const TABS = ["Pending", "Approved", "Rejected"];
const CHECKLIST_LABELS = [
  "Photos accurately show the facilities",
  "Location and entrance are clear",
  "Owner verification completed",
  "Sport, pricing and hours are valid",
];

export default function StadiumApprovals() {
  const {
    tabs, checklistLabels,
    activeTab, setActiveTab,
    search, setSearch,
    dateRange, setDateRange,
    rejecting, setRejecting,
    reason, setReason,
    selected, visible,
    count, updateStadium, selectStadium, toggleCheck, approve, confirmReject,
  } = StadiumApprovalsLogic({
    tabs: TABS,
    defaultDateRange: "October 2026",
    checklistLabels: CHECKLIST_LABELS,
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Stadium approvals</h1>
      <p className="mt-1 text-sm text-slate-500">
        Review new venues before they go live to players.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <FormField label="Search" htmlFor="admin-approvals-search" variant="compact">
          <InputField
            id="admin-approvals-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stadium or owner"
            className="w-full text-sm text-slate-700 outline-none"
          />
        </FormField>
        <FormField label="Date range" htmlFor="admin-approvals-date-range" variant="compact">
          <InputField
            id="admin-approvals-date-range"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            placeholder={"October 2026"}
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
        <h2 className="text-sm font-semibold text-slate-900">Approval queue</h2>

        <div className="mt-3">
          {visible.length === 0 && (
            <p className="py-6 text-center text-xs text-slate-500">No stadiums found.</p>
          )}
          {visible.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between border-b border-slate-200 py-3 text-xs last:border-b-0"
            >
              <div>
                <p className="text-slate-900">{s.name}</p>
                <p className="mt-0.5 text-slate-600">
                  {s.owner} · {s.location} · {s.sport} · EGP {s.rate} · {s.submitted}
                </p>
              </div>
              <Button
                onClick={() => selectStadium(s.id)}
                className="font-medium text-blue-600"
                title="Review"
              />
            </div>
          ))}
        </div>
      </Card>

      {selected && (
        <div className="mt-4 grid grid-cols-2 gap-4">
          <Card>
            <h2 className="text-sm font-semibold text-slate-900">
              Review · {selected.name}
            </h2>

            <img
              src={selected.photo}
              alt={selected.name}
              className="mt-4 h-48 w-full rounded-lg object-cover"
            />

            <span className="mt-4 inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
              {selected.status}
            </span>
            <p className="mt-3 text-xs text-slate-500">{selected.description}</p>

            <ul className="mt-3 space-y-3 text-xs text-slate-700">
              <li>Hourly rate · EGP {selected.rate}</li>
              <li>Owner · {selected.owner}</li>
              <li>Location · {selected.location}</li>
            </ul>

            {selected.status === "Rejected" && (
              <p className="mt-3 rounded-lg bg-red-50 p-3 text-xs text-red-700">
                Rejected: {selected.rejectReason}
              </p>
            )}

            {selected.status === "Pending" && !rejecting && (
              <div className="mt-4 flex gap-3">
                <Button
                  onClick={approve}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white"
                  title="Approve stadium"
                />
                <Button
                  onClick={() => setRejecting(true)}
                  className="rounded-lg bg-red-600 px-4 py-2 text-xs font-medium text-white"
                  title="Reject with reason"
                />
              </div>
            )}

            {selected.status === "Pending" && rejecting && (
              <div className="mt-4">
                <FormField
                  label="Rejection reason"
                  htmlFor="admin-rejection-reason"
                  variant="compact"
                >
                  <InputField
                    id="admin-rejection-reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Write the rejection reason (required)"
                    className="w-full text-xs text-slate-700 outline-none"
                    rows={3}
                  />
                </FormField>
                <div className="mt-2 flex gap-3">
                  <Button
                    onClick={confirmReject}
                    disabled={reason.trim() === ""}
                    className="rounded-lg bg-red-600 px-4 py-2 text-xs font-medium text-white disabled:opacity-40"
                    title="Confirm rejection"
                  />
                  <Button
                    onClick={() => setRejecting(false)}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-900"
                    title="Cancel"
                  />
                </div>
              </div>
            )}
          </Card>

          <Card>
            <h2 className="text-sm font-semibold text-slate-900">Review checklist</h2>

            <div className="mt-3 space-y-2 text-xs text-slate-700">
              {checklistLabels.map((label, index) => (
                <CheckboxField
                  key={label}
                  checked={selected.checklist[index]}
                  onChange={() => toggleCheck(index)}
                  labelClassName="flex items-center gap-2 text-xs text-slate-700"
                >
                  {label}
                </CheckboxField>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 px-4 py-3">
              <FormField
                label="Internal review note"
                htmlFor="admin-approval-internal-note"
                variant="compact"
                className="border-0 p-0"
              >
                <InputField
                  id="admin-approval-internal-note"
                  value={selected.note}
                  onChange={(e) => updateStadium(selected.id, { note: e.target.value })}
                  placeholder="Write an internal note"
                  rows={2}
                  className="w-full text-xs text-slate-700 outline-none"
                />
              </FormField>
            </div>

            <div className="mt-4 rounded-xl bg-blue-50 p-4 text-xs text-slate-600">
              <p className="font-semibold text-blue-600">Approval publishes the listing</p>
              <p className="mt-2">
                Players can book only approved and active stadiums. Rejection
                requires a reason and notifies the owner.
              </p>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
