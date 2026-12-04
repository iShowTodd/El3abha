import { useEffect, useState } from "react";
import { BookingContext } from "./BookingContext.js";
import { useAuth } from "../Auth/AuthContext.js";
import { mockBookingHistory } from "../../Data/MockBookingHistory.js";
import { mockUsers } from "../../Data/Mockdata.js";
import { sortBookingsNewestFirst } from "../../utils/bookingUtils.js";

export function BookingProvider({ children }) {
  const { user, updateUser } = useAuth();
  const userId = user?.id ?? null;

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadBookings() {
      await Promise.resolve();
      if (!active) return;

      if (!userId) {
        setBookings([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 200));

      if (active) {
        const list = (mockBookingHistory[userId] ?? []).map((item) => ({ ...item }));
        setBookings(sortBookingsNewestFirst(list));
        setLoading(false);
      }
    }

    loadBookings();

    return () => {
      active = false;
    };
  }, [userId]);

  function addBooking({ stadium, date, hour, total, paid, playerDetails, receipt }) {
    if (!userId || !stadium) return null;

    const newHistoryEntry = {
      id: Date.now(),
      stadiumId: stadium.id,
      stadiumName: stadium.name,
      sport: stadium.sport,
      area: stadium.area,
      city: stadium.city,
      image: stadium.image,
      lat: stadium.lat,
      lng: stadium.lng,
      date,
      start: hour,
      end: hour + 1,
      total,
      paid,
      status: "pending",
      playerDetails: playerDetails
        ? {
            name: playerDetails.name.trim(),
            phone: playerDetails.phone.trim(),
            email: playerDetails.email.trim(),
            note: playerDetails.note?.trim() || "",
          }
        : null,
      receiptName: receipt?.name ?? null,
    };

    if (!mockBookingHistory[userId]) {
      mockBookingHistory[userId] = [];
    }
    mockBookingHistory[userId] = [newHistoryEntry, ...mockBookingHistory[userId]];

    const foundUser = mockUsers.find((item) => item.id === userId);
    if (foundUser) {
      const userBookingEntry = {
        id: newHistoryEntry.id,
        stadium: stadium.name,
        sport: stadium.sport,
        date,
        start: hour,
        end: hour + 1,
        price: total,
        status: "upcoming",
      };
      foundUser.bookings = [userBookingEntry, ...foundUser.bookings];
      updateUser({ ...foundUser, bookings: [...foundUser.bookings] });
    }

    setBookings((prev) => sortBookingsNewestFirst([newHistoryEntry, ...prev]));
    return newHistoryEntry;
  }

  async function cancelBooking(bookingId) {
    await new Promise((resolve) => setTimeout(resolve, 250));

    if (userId && mockBookingHistory[userId]) {
      mockBookingHistory[userId] = mockBookingHistory[userId].map((booking) =>
        booking.id === bookingId ? { ...booking, status: "cancelled" } : booking,
      );
    }

    const foundUser = mockUsers.find((item) => item.id === userId);
    if (foundUser) {
      foundUser.bookings = foundUser.bookings.map((booking) =>
        booking.id === bookingId ? { ...booking, status: "cancelled" } : booking,
      );
      updateUser({ ...foundUser, bookings: [...foundUser.bookings] });
    }

    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId ? { ...booking, status: "cancelled" } : booking,
      ),
    );

    return { id: bookingId, status: "cancelled" };
  }

  return (
    <BookingContext.Provider value={{ bookings, loading, addBooking, cancelBooking }}>
      {children}
    </BookingContext.Provider>
  );
}
