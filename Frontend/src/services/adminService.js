// Admin dashboard: every call goes to /api/v1/admins/* (see the Swagger docs, "Admins").
import { api, getAllPages } from "../api/client.js";
import { monthRange } from "../api/catalog.js";

// ---------- overview ----------

export const getOverview = () => api.get("/admins/overview");

// ---------- users & owners ----------

// every player and owner account (admins are not listed)
export const getAccounts = () => getAllPages("/admins/users", (data) => data.users);
export const suspendAccount = (id) => api.patch(`/admins/users/${id}/suspend`);
export const restoreAccount = (id) => api.patch(`/admins/users/${id}/restore`);

// ---------- stadium approvals ----------

const VENUE_STATUSES = ["pending", "approved", "rejected"];

// every stadium (the API lists one status at a time)
export async function getStadiums() {
  const lists = await Promise.all(
    VENUE_STATUSES.map((status) => getAllPages("/admins/venues", (data) => data.venues, { status })),
  );
  return lists.flat();
}

// all details of one stadium, with photos and owner
export const getStadium = async (id) => (await api.get(`/admins/venues/${id}`)).venue;
export const approveStadium = (id) => api.patch(`/admins/venues/${id}/approve`);
export const rejectStadium = (id, reason) => api.patch(`/admins/venues/${id}/reject`, { rejectionReason: reason });

// ---------- bookings ----------

// every booking whose game is in `month` ("2026-12")
export const getBookings = (month) =>
  getAllPages("/admins/bookings", (data) => data.bookings, monthRange(month));

// ---------- messages (Contact us inbox) ----------

export const getMessages = () => getAllPages("/admins/messages", (data) => data.messages);
export const setMessageStatus = (id, status) => api.patch(`/admins/messages/${id}`, { status });
export const deleteMessage = (id) => api.delete(`/admins/messages/${id}`);
