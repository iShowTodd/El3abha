import { useState } from "react";
import { getBookingsData } from "../../../services/adminService.js";

export default function useBookings({ tabs, defaultDateRange }) {
  const { bookings, monthTotal } = getBookingsData();
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [search, setSearch] = useState("");

  const visibleBookings = bookings.filter((b) => {
    const matchesTab = activeTab === "All" || b.status === activeTab;
    const text = `${b.id} ${b.player} ${b.stadium} ${b.owner}`.toLowerCase();
    const matchesSearch = text.includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return {
    tabs,
    dateRange: defaultDateRange,
    monthTotal,
    activeTab,
    setActiveTab,
    search,
    setSearch,
    visibleBookings,
  };
}
