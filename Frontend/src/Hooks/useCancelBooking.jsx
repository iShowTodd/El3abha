import { useState } from "react";
import { useBookings } from "../Context/Booking/BookingContext.js";
import { useAlert } from "../Context/Alert/AlertContext.js";

export default function useCancelBooking() {
  const { cancelBooking } = useBookings();
  const { showAlert } = useAlert();

  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState("");

  const closeCancel = () => {
    if (cancelling) return;
    setCancelTarget(null);
    setCancelError("");
  };

  const confirmCancel = async () => {
    setCancelling(true);
    setCancelError("");
    try {
      await cancelBooking(cancelTarget.id);
      setCancelTarget(null);
      showAlert("Booking cancelled successfully.", "info");
    } catch {
      setCancelError("Couldn't cancel this booking. Try again.");
    } finally {
      setCancelling(false);
    }
  };

  return {
    cancelTarget,
    cancelling,
    cancelError,
    openCancel: setCancelTarget,
    closeCancel,
    confirmCancel,
  };
}
