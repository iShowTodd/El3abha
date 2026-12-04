import { useState } from "react";
import { getStadiumApprovalsData } from "../../../services/adminService.js";

export default function useStadiumApprovals({
  tabs,
  defaultDateRange,
  checklistLabels,
}) {
  const data = getStadiumApprovalsData();
  const [stadiums, setStadiums] = useState(data.stadiums);
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState(defaultDateRange);
  const [selectedId, setSelectedId] = useState(data.stadiums[0]?.id ?? null);
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState("");

  const selected = stadiums.find((s) => s.id === selectedId);

  const visible = stadiums.filter((s) => {
    const text = `${s.name} ${s.owner} ${s.location}`.toLowerCase();
    return s.status === activeTab && text.includes(search.toLowerCase());
  });

  function count(status) {
    return stadiums.filter((s) => s.status === status).length;
  }

  function updateStadium(id, changes) {
    setStadiums(stadiums.map((s) => (s.id === id ? { ...s, ...changes } : s)));
  }

  function selectStadium(id) {
    setSelectedId(id);
    setRejecting(false);
  }

  function toggleCheck(index) {
    const newList = selected.checklist.map((v, i) => (i === index ? !v : v));
    updateStadium(selected.id, { checklist: newList });
  }

  function approve() {
    updateStadium(selected.id, { status: "Approved" });
  }

  function confirmReject() {
    if (reason.trim() === "") return;
    updateStadium(selected.id, { status: "Rejected", rejectReason: reason });
    setReason("");
    setRejecting(false);
  }

  return {
    tabs,
    checklistLabels,
    activeTab, setActiveTab,
    search, setSearch,
    dateRange, setDateRange,
    rejecting, setRejecting,
    reason, setReason,
    selected, visible,
    count, updateStadium, selectStadium, toggleCheck, approve, confirmReject,
  };
}
