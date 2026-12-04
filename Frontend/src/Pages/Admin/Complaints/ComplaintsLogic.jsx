import { useState } from "react";
import { getComplaintsData } from "../../../services/adminService.js";

export default function useComplaints({ tabs, defaultDateRange }) {
  const data = getComplaintsData();
  const [complaints, setComplaints] = useState(data.complaints);
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState(defaultDateRange);
  const [selectedId, setSelectedId] = useState(data.complaints[0]?.id ?? null);
  const [message, setMessage] = useState("");

  const selected = complaints.find((c) => c.id === selectedId);

  function count(status) {
    return complaints.filter((c) => c.status === status).length;
  }

  function update(id, changes) {
    setComplaints(complaints.map((c) => (c.id === id ? { ...c, ...changes } : c)));
    setMessage("");
  }

  function selectCase(id) {
    setSelectedId(id);
    setMessage("");
  }

  function sendUpdate() {
    update(selected.id, {
      status: "In review",
      timeline: [...selected.timeline, "Now · Update sent to player"],
    });
    setMessage("Update sent to the player.");
  }

  function markResolved() {
    update(selected.id, {
      status: "Resolved",
      timeline: [...selected.timeline, "Now · Marked resolved"],
    });
    setMessage("Case marked as resolved.");
  }

  function contactOwner() {
    update(selected.id, {
      timeline: [...selected.timeline, "Now · Owner contacted"],
    });
  }

  const visible = complaints.filter((c) => {
    const text = `${c.id} ${c.issue} ${c.reporter} ${c.stadium}`.toLowerCase();
    return c.status === activeTab && text.includes(search.toLowerCase());
  });

  return {
    tabs,
    admins: data.admins,
    resolutionTypes: data.resolutionTypes,
    activeTab, setActiveTab,
    search, setSearch,
    dateRange, setDateRange,
    selected, visible, message,
    count, update, selectCase, sendUpdate, markResolved, contactOwner,
  };
}
