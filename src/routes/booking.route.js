const { Router } = require("express");

const { protect, allowedTo } = require("../middlewares/auth.middleware");
const uploadReceipt = require("../middlewares/receiptUpload.middleware");

const {
  getSlotsValidator,
  checkoutValidator,
  createBookingValidator,
  venueBookingsValidator,
  updateStatusValidator,
  myBookingsValidator,
  bookingIdValidator,
} = require("../validators/booking.validator");

const {
  getVenueSlots,
  getCheckout,
  createBooking,
  getMyBookings,
  getVenueBookings,
  updateBookingStatus,
  getBookingDetails,
  // cancelBooking,
} = require("../controllers/booking.controller");

const router = Router();
// Done
router.get("/venues/:id/slots", protect, getSlotsValidator, getVenueSlots);

// Done
router.get("/checkout", protect, checkoutValidator, getCheckout);

// Done
router.post(
  "/",
  protect,
  allowedTo("PLAYER"),
  uploadReceipt.single("receipt"), // must come before the validator (it fills req.body)
  createBookingValidator,
  createBooking,
);

// Done
router.get(
  "/my",
  protect,
  allowedTo("PLAYER"),
  myBookingsValidator,
  getMyBookings,
);

// Done
router.get(
  "/venue/:venueId",
  protect,
  allowedTo("OWNER", "ADMIN"),
  venueBookingsValidator,
  getVenueBookings,
);

// Done
router.patch(
  "/:id/status",
  protect,
  allowedTo("OWNER", "ADMIN"),
  updateStatusValidator,
  updateBookingStatus,
);

// "Details" button (keep it after /my so "my" is not read as an id)
// Done
router.get("/:id", protect, bookingIdValidator, getBookingDetails);

// "Cancel" button
// router.patch(
//   "/:id/cancel",
//   protect,
//   allowedTo("PLAYER"),
//   bookingIdValidator,
//   cancelBooking,
// );

module.exports = router;
