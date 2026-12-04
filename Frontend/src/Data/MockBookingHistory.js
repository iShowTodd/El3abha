import { mockUsers } from "./Mockdata";
import { mockStadiums } from "./MockStadiums";

const DEPOSIT_PERCENT = 20;

const statusOverride = {
  2003: "pending",
  4005: "rejected",
};

const toStatus = (b) =>
  statusOverride[b.id] ?? (b.status === "upcoming" ? "confirmed" : b.status);

const toHistory = (b) => {
  const s = mockStadiums.find((x) => x.name === b.stadium);
  return {
    id: b.id,
    code: b.code,
    stadiumId: s?.id,
    stadiumName: b.stadium,
    sport: b.sport,
    area: s?.area ?? "",
    city: s?.city ?? "",
    image: s?.image,
    lat: 30.0074,
    lng: 31.4913,
    date: b.date,
    start: b.start, 
    end: b.end,
    total: b.price,
    paid: Math.round((b.price * DEPOSIT_PERCENT) / 100),
    status: toStatus(b),
  };
};

export const mockBookingHistory = Object.fromEntries(
  mockUsers.map((u) => [u.id, u.bookings.map(toHistory)]),
);