import { useState } from "react";
import { getUsersOwnersData } from "../../../services/adminService.js";

export default function useUsersOwners({ tabs, defaultDateRange }) {
  const data = getUsersOwnersData();
  const [accounts, setAccounts] = useState(data.accounts);
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState(defaultDateRange);

  const pendingOwner = accounts.find((a) => a.status === "Pending verification");

  function changeStatus(id, newStatus) {
    setAccounts(accounts.map((a) => (a.id === id ? { ...a, status: newStatus } : a)));
  }

  function restore(a) {
    changeStatus(a.id, a.role === "User" ? "Active" : "Verified");
  }

  function suspend(a) {
    changeStatus(a.id, "Suspended");
  }

  function verifyOwner(id) {
    changeStatus(id, "Verified");
  }

  function matchesTab(a) {
    if (activeTab === "All accounts") return true;
    if (activeTab === "Users") return a.role === "User";
    if (activeTab === "Owners") return a.role === "Stadium Owner";
    return a.status === activeTab;
  }

  const visible = accounts.filter((a) => {
    const text = `${a.name} ${a.email} ${a.id}`.toLowerCase();
    return matchesTab(a) && text.includes(search.toLowerCase());
  });

  return {
    tabs,
    total: data.total,
    activeTab, setActiveTab,
    search, setSearch,
    dateRange, setDateRange,
    visible, pendingOwner,
    restore, suspend, verifyOwner,
  };
}
