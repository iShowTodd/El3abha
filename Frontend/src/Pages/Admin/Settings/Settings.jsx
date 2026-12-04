import Button from "../../../Components/Button.jsx";
import Card from "../Components/Card.jsx";
import SettingsLogic from "./SettingsLogic.jsx";
import Field from "./Field.jsx";
import Toggle from "./Toggle.jsx";

function Message({ msg, section }) {
  if (msg.section !== section) return null;
  return <p className="text-xs text-green-700">{msg.text}</p>;
}

export default function Settings() {
  const {
    general, policies, notifications, admins,
    inviteEmail, setInviteEmail, msg,
    show, updateGeneral, updatePolicy, togglePolicy, toggleNotification, sendInvite,
  } = SettingsLogic();

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
      <p className="mt-1 text-sm text-slate-500">
        Configure platform policies, payments, notifications and access.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="space-y-4">
          <Card>
            <h2 className="text-sm font-semibold text-slate-900">General settings</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Field label="Platform name" value={general.name} onChange={(v) => updateGeneral("name", v)} />
              <Field label="Support email" value={general.email} onChange={(v) => updateGeneral("email", v)} />
              <Field label="Currency" value={general.currency} onChange={(v) => updateGeneral("currency", v)} />
              <Field label="Timezone" value={general.timezone} onChange={(v) => updateGeneral("timezone", v)} />
            </div>
            <div className="mt-3">
              <Field label="Language" value={general.language} onChange={(v) => updateGeneral("language", v)} />
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Button
                onClick={() => show("general", "General settings saved.")}
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white"
                title="Save general settings"
              />
              <Message msg={msg} section="general" />
            </div>
          </Card>

          <Card>
            <h2 className="text-sm font-semibold text-slate-900">Fees & booking policies</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Field label="Player service fee (EGP)" type="number" value={policies.fee} onChange={(v) => updatePolicy("fee", v)} />
              <Field label="Owner commission (%)" type="number" value={policies.commission} onChange={(v) => updatePolicy("commission", v)} />
            </div>
            <div className="mt-3">
              <Field label="Full refund cutoff" value={policies.cutoff} onChange={(v) => updatePolicy("cutoff", v)} />
            </div>
            <div className="mt-3">
              <Toggle
                label="Require stadium approval"
                on={policies.requireApproval}
                onClick={() => togglePolicy("requireApproval")}
              />
              <Toggle
                label="Allow instant booking"
                on={policies.instantBooking}
                onClick={() => togglePolicy("instantBooking")}
              />
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Button
                onClick={() => show("policies", "Booking policies saved.")}
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white"
                title="Save booking policies"
              />
              <Message msg={msg} section="policies" />
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <h2 className="text-sm font-semibold text-slate-900">Platform notifications</h2>
            <div className="mt-3">
              <Toggle label="Payment failure alerts" on={notifications.payment} onClick={() => toggleNotification("payment")} />
              <Toggle label="New approval requests" on={notifications.approvals} onClick={() => toggleNotification("approvals")} />
              <Toggle label="Complaint escalations" on={notifications.complaints} onClick={() => toggleNotification("complaints")} />
              <Toggle label="Weekly report emails" on={notifications.weekly} onClick={() => toggleNotification("weekly")} />
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Button
                onClick={() => show("notifications", "Notifications saved.")}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-900"
                title="Save notifications"
              />
              <Message msg={msg} section="notifications" />
            </div>
          </Card>

          <Card>
            <h2 className="text-sm font-semibold text-slate-900">Administrator access</h2>
            <div className="mt-3">
              {admins.map((a) => (
                <div
                  key={a.name}
                  className="border-b border-slate-200 py-3 text-xs last:border-b-0"
                >
                  <p className="text-slate-900">{a.name}</p>
                  <p className="mt-0.5 text-slate-600">
                    {a.role} · {a.status}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3">
              <Field label="Invite email" value={inviteEmail} onChange={setInviteEmail} />
            </div>
            <div className="mt-3 flex items-center gap-3">
              <Button
                onClick={sendInvite}
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white"
                title="Send admin invitation"
              />
              <Message msg={msg} section="invite" />
            </div>

            <div className="mt-4 rounded-xl bg-blue-50 p-4 text-xs text-slate-600">
              <p className="font-semibold text-blue-600">Restricted access</p>
              <p className="mt-2">
                Admin registration requires a valid invitation. Invitations
                expire in 72 hours and cannot be used for public signup.
              </p>
            </div>
          </Card>
        </div>
      </div>

    </div>
  );
}
