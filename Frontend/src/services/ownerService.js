// Mock API layer. Each function returns a Promise, exactly like a real fetch would.
// To go live: replace the body of each function with a fetch() to your backend and
// keep the return shape. Nothing in the UI needs to change.
import * as db from '../Data/ownerData.js';

const wait = (value, ms = 120) =>
  new Promise((resolve) => setTimeout(() => resolve(structuredClone(value)), ms));

export const getWorkspace = () =>
  wait({
    owner: db.owner,
    support: db.support,
    stadiums: db.stadiums,
    bookings: db.bookings,
    bookingTotals: db.bookingTotals,
    slotOverrides: db.slotOverrides,
    earnings: db.earnings,
    transactions: db.transactions,
    payout: db.payout,
    notifications: db.notifications,
    overviewStats: db.overviewStats,
  });

// Create (no id) or update (has id) a stadium. Return the saved stadium.
export const saveStadium = (stadium) => wait(stadium, 200);
export const setStadiumStatus = (id, status) => wait({ id, status }, 150);
export const cancelBooking = (id, reason) => wait({ id, reason, status: 'cancelled' }, 150);
export const blockSlot = (stadiumId, key, reason) => wait({ stadiumId, key, reason }, 150);
export const saveOpeningHours = (id, hours) => wait({ id, ...hours }, 150);
export const savePayout = (payout) => wait(payout, 150);
