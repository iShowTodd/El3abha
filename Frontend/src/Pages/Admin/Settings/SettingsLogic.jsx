import { useState } from "react";
import { getSettingsData } from "../../../services/adminService.js";

export default function useSettings() {
  const data = getSettingsData();
  const [general, setGeneral] = useState(data.general);
  const [policies, setPolicies] = useState(data.policies);
  const [notifications, setNotifications] = useState(data.notifications);
  const [admins, setAdmins] = useState(data.admins);
  const [inviteEmail, setInviteEmail] = useState("");
  const [msg, setMsg] = useState({ section: "", text: "" });

  function show(section, text) {
    setMsg({ section, text });
  }

  const updateGeneral = (key, value) => setGeneral({ ...general, [key]: value });
  const updatePolicy = (key, value) => setPolicies({ ...policies, [key]: value });
  const togglePolicy = (key) => setPolicies({ ...policies, [key]: !policies[key] });
  const toggleNotification = (key) =>
    setNotifications({ ...notifications, [key]: !notifications[key] });

  function sendInvite() {
    if (!inviteEmail.includes("@")) {
      show("invite", "Please enter a valid email.");
      return;
    }
    setAdmins([...admins, { name: inviteEmail, role: "Invitation sent", status: "Pending" }]);
    setInviteEmail("");
    show("invite", "Invitation sent.");
  }

  return {
    general, policies, notifications, admins,
    inviteEmail, setInviteEmail, msg,
    show, updateGeneral, updatePolicy, togglePolicy, toggleNotification, sendInvite,
  };
}
