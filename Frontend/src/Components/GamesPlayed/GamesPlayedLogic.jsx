import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { mockFavorites } from "../../Data/MockStadiums.js"; //API

const PREVIEW_LIMIT = 4;

export const UPCOMING_STATUSES = ["confirmed", "upcoming"];

const filters = [
  { key: "all", label: "All" },
  { key: "upcoming", label: "Upcoming" },
  { key: "pending", label: "Pending" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
  { key: "rejected", label: "Rejected" },
];

function matchesFilter(booking, filterKey) {
  if (filterKey === "all") return true;
  if (filterKey === "upcoming") return UPCOMING_STATUSES.includes(booking.status);
  return booking.status === filterKey;
}

export default function useGamesPlayedLogic({ bookings, expandable, onDetails }) {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");
  const [showAll, setShowAll] = useState(false);

  const tabItems = filters.map((f) => ({
    key: f.key,
    label: f.label,
    count: bookings.filter((b) => matchesFilter(b, f.key)).length,
  }));

  const filteredBookings = bookings.filter((b) => matchesFilter(b, activeFilter));
  const visibleBookings =
    expandable && showAll ? filteredBookings : filteredBookings.slice(0, PREVIEW_LIMIT);
  const hasMore = filteredBookings.length > PREVIEW_LIMIT;

  const handleFilterChange = (key) => {
    setActiveFilter(key);
    setShowAll(false);
  };

  const handleViewAll = () => {
    if (expandable) setShowAll((prev) => !prev);
    else navigate("/bookinghistory");
  };
  const viewAllLabel = expandable
    ? showAll
      ? "Show less"
      : "View all bookings"
    : "Go to history";

  const handleShowDetails = (booking) => {
    if (onDetails) onDetails(booking);
    else navigate("/bookinghistory", { state: { bookingId: booking.id } });
  };

  const handleBookAgain = (booking) => {
    const stadiumName = booking.stadiumName ?? booking.stadium;
    const found = mockFavorites.find((s) => s.name === stadiumName);
    const stadiumId = booking.stadiumId ?? found?.id;
    navigate(stadiumId ? `${"/stadiums"}/${stadiumId}` : "/stadiums");
  };

  return {
    activeFilter,
    tabItems,
    handleFilterChange,
    filteredBookings,
    visibleBookings,
    hasMore,
    viewAllLabel,
    handleViewAll,
    handleShowDetails,
    handleBookAgain,
    goToStadiums: () => navigate("/stadiums"),
  };
}
