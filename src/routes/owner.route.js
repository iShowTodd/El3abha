const { Router } = require("express");

const { protect, allowedTo } = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");

const {
  listBookingsValidator,
  cancelBookingValidator,
  availabilityValidator,
  createBlockValidator,
  blockIdValidator,
  earningsValidator,
  listVenuesValidator,
  venueIdValidator,
  addPhotosValidator,
  photoIdValidator,
} = require("../validators/owner.validator");
const {
  createVenueValidator,
  updateVenueValidator,
} = require("../validators/venue.validator");
const {
  bookingIdValidator,
  updateStatusValidator,
} = require("../validators/booking.validator");

const {
  getOverview,
  listBookings,
  cancelBooking,
  getAvailability,
  createBlock,
  deleteBlock,
  getEarnings,
  listVenues,
  getVenue,
  updateVenue,
  addPhotos,
  deletePhoto,
} = require("../controllers/owner.controller");
// reused from the other controllers
const {
  createVenue,
  pauseVenue,
  resumeVenue,
  deleteVenue,
} = require("../controllers/venue.controller");
const {
  getBookingDetails,
  updateBookingStatus,
} = require("../controllers/booking.controller");

const router = Router();

// every owner route needs a logged in owner
router.use(protect, allowedTo("OWNER"));

// Overview page
router.get("/overview", getOverview);

// Bookings page
router.get("/bookings", listBookingsValidator, listBookings);
router.get("/bookings/:id", bookingIdValidator, getBookingDetails);
router.patch("/bookings/:id/status", updateStatusValidator, updateBookingStatus); // accept / reject
router.patch("/bookings/:id/cancel", cancelBookingValidator, cancelBooking);

// Availability page
router.get("/availability", availabilityValidator, getAvailability);
router.post("/venues/:id/blocks", createBlockValidator, createBlock);
router.delete("/blocks/:id", blockIdValidator, deleteBlock);

// Earnings page
router.get("/earnings", earningsValidator, getEarnings);

// Stadium listings page
router.get("/venues", listVenuesValidator, listVenues);
router.patch("/venues/:id/pause", venueIdValidator, pauseVenue);
router.patch("/venues/:id/resume", venueIdValidator, resumeVenue);
router.delete("/venues/:id", venueIdValidator, deleteVenue);

// Add / edit stadium page
router.post("/venues", upload.single("image"), createVenueValidator, createVenue);
router.get("/venues/:id", venueIdValidator, getVenue);
router.patch("/venues/:id", updateVenueValidator, updateVenue);
router.post("/venues/:id/photos", upload.array("images", 10), addPhotosValidator, addPhotos);
router.delete("/venues/:id/photos/:photoId", photoIdValidator, deletePhoto);

module.exports = router;
