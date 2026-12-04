import Button from "../../../Components/Button.jsx";
import FilterTabs from "../../../Components/FilterTabs.jsx";
import { FormField } from "../../../Components/Fields/FormField.jsx";
import InputField from "../../../Components/Fields/InputFields.jsx";
import Card from "../Components/Card.jsx";
import LoadState from "../Components/LoadState.jsx";
import MessagesLogic from "./MessagesLogic.jsx";

const TABS = [
  { key: "all", label: "All" },
  { key: "new", label: "New" },
  { key: "read", label: "Read" },
  { key: "resolved", label: "Resolved" },
];
const STATUS_STYLE = {
  new: "bg-blue-50 text-blue-600",
  read: "bg-slate-100 text-slate-600",
  resolved: "bg-green-50 text-green-700",
};
const ROLE_LABEL = { PLAYER: "Player", OWNER: "Owner", ADMIN: "Admin" };

const formatDate = (value) =>
  new Date(String(value).replace(" ", "T")).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });

export default function Messages() {
  const {
    messages, error, reload,
    activeTab, setActiveTab,
    search, setSearch,
    visible, count,
    openId, toggleOpen,
    busyId, actionError,
    setStatus, remove,
  } = MessagesLogic({ tabs: TABS });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Messages</h1>
      <p className="mt-1 text-sm text-slate-500">
        Questions sent from the Contact us page. Open a message to mark it read.
      </p>

      <div className="mt-6">
        <FormField label="Search" htmlFor="admin-messages-search" variant="compact">
          <InputField
            id="admin-messages-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, email or message"
            className="w-full text-sm text-slate-700 outline-none"
          />
        </FormField>
      </div>

      <FilterTabs
        items={TABS.map((tab) => ({ ...tab, count: messages ? count(tab.key) : undefined }))}
        activeKey={activeTab}
        onChange={setActiveTab}
        className="mt-4"
        buttonClassName="h-[24px] px-3 text-xs font-medium"
      />

      <Card className="mt-4">
        <h2 className="text-sm font-semibold text-slate-900">Inbox</h2>
        {actionError && <p role="alert" className="mt-3 text-xs text-red-600">{actionError}</p>}

        {!messages ? (
          <div className="mt-3">
            <LoadState error={error} onRetry={reload} />
          </div>
        ) : (
          <>
            <ul className="mt-3">
              {visible.length === 0 && (
                <li className="py-6 text-center text-xs text-slate-500">No messages here.</li>
              )}
              {visible.map((m) => {
                const open = openId === m.id;
                const busy = busyId === m.id;
                return (
                  <li key={m.id} className="border-b border-slate-200 py-3 text-xs last:border-b-0">
                    <button
                      type="button"
                      onClick={() => toggleOpen(m)}
                      aria-expanded={open}
                      className="flex w-full items-start justify-between gap-4 text-left"
                    >
                      <div className="min-w-0">
                        <p className={`text-slate-900 ${m.status === "new" ? "font-semibold" : ""}`}>
                          {m.name} · #{m.id}
                          {m.sentBy && (
                            <span className="ml-1 text-slate-500">({ROLE_LABEL[m.sentBy.role] ?? "User"} account)</span>
                          )}
                        </p>
                        <p className={`mt-0.5 text-slate-600 ${open ? "" : "truncate"}`}>{m.message}</p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <span className={`rounded-full px-2 py-0.5 font-medium capitalize ${STATUS_STYLE[m.status]}`}>
                          {m.status}
                        </span>
                        <span className="text-slate-400">{formatDate(m.createdAt)}</span>
                      </div>
                    </button>

                    {open && (
                      <div className="mt-3 rounded-lg bg-slate-50 p-3">
                        <p className="whitespace-pre-wrap text-slate-700">{m.message}</p>
                        <p className="mt-3 text-slate-600">
                          Phone: <a className="text-blue-600 hover:underline" href={`tel:${m.phone}`}>{m.phone}</a>
                          {m.email && (
                            <>
                              {" · "}Email:{" "}
                              <a className="text-blue-600 hover:underline" href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your message to El3abha")}`}>
                                {m.email}
                              </a>
                            </>
                          )}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-4">
                          {m.status !== "resolved" ? (
                            <Button
                              onClick={() => setStatus(m, "resolved")}
                              disabled={busy}
                              className="font-medium text-green-600 disabled:opacity-40"
                              title="Mark resolved"
                            />
                          ) : (
                            <Button
                              onClick={() => setStatus(m, "read")}
                              disabled={busy}
                              className="font-medium text-blue-600 disabled:opacity-40"
                              title="Reopen"
                            />
                          )}
                          {m.status !== "new" && (
                            <Button
                              onClick={() => setStatus(m, "new")}
                              disabled={busy}
                              className="font-medium text-slate-600 disabled:opacity-40"
                              title="Mark unread"
                            />
                          )}
                          <Button
                            onClick={() => remove(m)}
                            disabled={busy}
                            className="font-medium text-red-600 disabled:opacity-40"
                            title="Delete"
                          />
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <p className="mt-3 text-xs text-slate-500">
              Showing {visible.length} of {messages.length} messages
            </p>
          </>
        )}
      </Card>
    </div>
  );
}
