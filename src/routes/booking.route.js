const { Router } = require("express");

const { protect, allowedTo } = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");

const {
  getVenueSlots,
  getCheckout,
  createBooking,
  getMyBookings,
  getVenueBookings,
  updateBookingStatus,
} = require("../controllers/booking.controller");

const router = Router();

router.get("/venues/:id/slots", protect, getVenueSlots);
router.get("/checkout", protect, getCheckout);

router.post(
  "/",
  protect,
  allowedTo("PLAYER"),
  upload.single("receipt"),
  createBooking,
);

router.get("/my", protect, allowedTo("PLAYER"), getMyBookings);

router.get(
  "/venue/:venueId",
  protect,
  allowedTo("OWNER", "ADMIN"),
  getVenueBookings,
);

router.patch(
  "/:id/status",
  protect,
  allowedTo("OWNER", "ADMIN"),
  updateBookingStatus,
);

module.exports = router;
