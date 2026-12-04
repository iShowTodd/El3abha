import Button from "../../../Components/Button.jsx";
import FilterTabs from "../../../Components/FilterTabs.jsx";
import { FormField } from "../../../Components/Fields/FormField.jsx";
import InputField from "../../../Components/Fields/InputFields.jsx";
import CheckboxField from "../../../Components/Fields/CheckboxField.jsx";
import Card from "../Components/Card.jsx";
import LoadState from "../Components/LoadState.jsx";
import StadiumApprovalsLogic from "./StadiumApprovalsLogic.jsx";
import {
  FACILITY_LABELS,
  PITCH_SIZE_LABELS,
  SURFACE_LABELS,
  sportLabel,
  timeLabel,
} from "../../../api/catalog.js";
import { egp } from "../../../utils/ownerUtils.js";

const TABS = [
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
];
const STATUS_STYLE = {
  pending: "bg-amber-50 text-amber-700",
  approved: "bg-green-50 text-green-700",
  rejected: "bg-red-50 text-red-700",
};
const CHECKLIST_LABELS = [
  "Photos accurately show the facilities",
  "Location and entrance are clear",
  "Sport, pricing and hours are valid",
  "An InstaPay address is set for deposits",
];

const shortDate = (value) =>
  new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export default function StadiumApprovals() {
  const {
    stadiums, error, reload,
    activeTab, changeTab,
    search, setSearch,
    rejecting, setRejecting,
    reason, setReason,
    busy, actionError,
    selectedId, selected, selectedError, reloadSelected,
    visible, count, checked,
    selectStadium, toggleCheck, approve, confirmReject,
  } = StadiumApprovalsLogic({ tabs: TABS });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Stadium approvals</h1>
      <p className="mt-1 text-sm text-slate-500">
        Review new venues before they go live to players.
      </p>

      <div className="mt-6">
        <FormField label="Search" htmlFor="admin-approvals-search" variant="compact">
          <InputField
            id="admin-approvals-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stadium, owner or city"
            className="w-full text-sm text-slate-700 outline-none"
          />
        </FormField>
      </div>

      <FilterTabs
        items={TABS.map((tab) => ({ ...tab, count: stadiums ? count(tab.key) : undefined }))}
        activeKey={activeTab}
        onChange={changeTab}
        className="mt-4"
        buttonClassName="h-[24px] px-3 text-xs font-medium"
      />

      <Card className="mt-4">
        <h2 className="text-sm font-semibold text-slate-900">Approval queue</h2>

        <div className="mt-3">
          {!stadiums && <LoadState error={error} onRetry={reload} />}
          {stadiums && visible.length === 0 && (
            <p className="py-6 text-center text-xs text-slate-500">No stadiums found.</p>
          )}
          {visible.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between border-b border-slate-200 py-3 text-xs last:border-b-0"
            >
              <div>
                <p className={s.id === selectedId ? "font-semibold text-blue-600" : "text-slate-900"}>{s.name}</p>
                <p className="mt-0.5 text-slate-600">
                  {s.owner.name} · {s.neighborhood}, {s.city} · {sportLabel(s.sportCategory)} · {egp(s.hourlyPrice)} / hour · Submitted{" "}
                  {shortDate(s.createdAt)}
                </p>
              </div>
              <Button onClick={() => selectStadium(s.id)} className="font-medium text-blue-600" title="Review" />
            </div>
          ))}
        </div>
      </Card>

      {selectedId && !selected && (
        <Card className="mt-4">
          <LoadState error={selectedError} onRetry={reloadSelected} />
        </Card>
      )}

      {selected && (
        <div className="mt-4 grid grid-cols-2 gap-4">
          <Card>
            <h2 className="text-sm font-semibold text-slate-900">Review · {selected.name}</h2>

            {selected.photos[0] && (
              <img src={selected.photos[0].imageUrl} alt={selected.name} className="mt-4 h-48 w-full rounded-lg object-cover" />
            )}
            {selected.photos.length > 1 && (
              <div className="mt-2 flex gap-2 overflow-x-auto">
                {selected.photos.slice(1).map((p) => (
                  <a key={p.id} href={p.imageUrl} target="_blank" rel="noreferrer">
                    <img src={p.imageUrl} alt="" className="h-14 w-20 shrink-0 rounded-md object-cover" />
                  </a>
                ))}
              </div>
            )}

            <span className={`mt-4 inline-block rounded-full px-3 py-1 text-xs font-medium capitalize ${STATUS_STYLE[selected.status]}`}>
              {selected.status}
            </span>
            <p className="mt-3 text-xs text-slate-500">{selected.description}</p>

            <ul className="mt-3 space-y-3 text-xs text-slate-700">
              <li>
                {sportLabel(selected.sportCategory)} · {PITCH_SIZE_LABELS[selected.pitchSize]} · {SURFACE_LABELS[selected.surface]}
              </li>
              <li>Hourly rate · {egp(selected.hourlyPrice)} · {selected.bookingDuration}-minute slots</li>
              <li>Open · {timeLabel(selected.openingTime)} – {timeLabel(selected.closingTime)}</li>
              <li>Owner · {selected.owner.name} ({selected.owner.accountCode}) · {selected.owner.email}</li>
              <li>Location · {selected.streetAddress}, {selected.neighborhood}, {selected.city}</li>
              <li>Venue contact · {selected.contactPhone}</li>
              <li>InstaPay · {selected.instapayAddress || "Not set"}</li>
              <li>
                Facilities · {selected.facilities.length ? selected.facilities.map((f) => FACILITY_LABELS[f] ?? f).join(", ") : "None"}
              </li>
              {typeof selected.latitude === "number" && (
                <li>
                  Map ·{" "}
                  <a
                    className="text-blue-600 hover:underline"
                    href={`https://www.google.com/maps?q=${selected.latitude},${selected.longitude}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in Google Maps
                  </a>
                </li>
              )}
            </ul>

            {selected.status === "rejected" && selected.rejectionReason && (
              <p className="mt-3 rounded-lg bg-red-50 p-3 text-xs text-red-700">Rejected: {selected.rejectionReason}</p>
            )}
            {actionError && <p role="alert" className="mt-3 text-xs text-red-600">{actionError}</p>}

            {selected.status === "pending" && !rejecting && (
              <div className="mt-4 flex gap-3">
                <Button
                  onClick={approve}
                  disabled={busy}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white disabled:opacity-40"
                  title="Approve stadium"
                />
                <Button
                  onClick={() => setRejecting(true)}
                  className="rounded-lg bg-red-600 px-4 py-2 text-xs font-medium text-white"
                  title="Reject with reason"
                />
              </div>
            )}

            {selected.status === "pending" && rejecting && (
              <div className="mt-4">
                <FormField label="Rejection reason" htmlFor="admin-rejection-reason" variant="compact">
                  <InputField
                    id="admin-rejection-reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="The owner will see this reason (required)"
                    className="w-full text-xs text-slate-700 outline-none"
                    rows={3}
                  />
                </FormField>
                <div className="mt-2 flex gap-3">
                  <Button
                    onClick={confirmReject}
                    disabled={busy || reason.trim() === ""}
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
              {CHECKLIST_LABELS.map((label, index) => (
                <CheckboxField
                  key={label}
                  checked={checked.includes(index)}
                  onChange={() => toggleCheck(index)}
                  labelClassName="flex items-center gap-2 text-xs text-slate-700"
                >
                  {label}
                </CheckboxField>
              ))}
            </div>

            <div className="mt-4 rounded-xl bg-blue-50 p-4 text-xs text-slate-600">
              <p className="font-semibold text-blue-600">Approval publishes the listing</p>
              <p className="mt-2">
                Players can book only approved and active stadiums. A rejection needs a reason, which the owner sees in
                their listings.
              </p>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
