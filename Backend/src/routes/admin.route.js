const { Router } = require("express");

const { protect, allowedTo } = require("../middlewares/auth.middleware");

const {
  listUsersValidator,
  userIdValidator,
  listVenuesValidator,
  listBookingsValidator,
} = require("../validators/admin.validator");
const {
  venueIdValidator,
  rejectVenueValidator,
} = require("../validators/venue.validator");
const { bookingIdValidator } = require("../validators/booking.validator");
const {
  listMessagesValidator,
  updateMessageValidator,
  messageIdValidator,
} = require("../validators/contact.validator");

const {
  getOverview,
  listUsers,
  suspendUser,
  restoreUser,
  listVenues,
  getVenueForReview,
  listBookings,
} = require("../controllers/admin.controller");
// reused from the other controllers
const { approveVenue, rejectVenue } = require("../controllers/venue.controller");
const { getBookingDetails } = require("../controllers/booking.controller");
const {
  listMessages,
  updateMessageStatus,
  deleteMessage,
} = require("../controllers/contact.controller");

const router = Router();

// every admin route needs a logged in admin
router.use(protect, allowedTo("ADMIN"));

// Overview page
router.get("/overview", getOverview);

// Users & owners page
router.get("/users", listUsersValidator, listUsers);
router.patch("/users/:id/suspend", userIdValidator, suspendUser);
router.patch("/users/:id/restore", userIdValidator, restoreUser);

// Stadium approvals page
router.get("/venues", listVenuesValidator, listVenues);
router.get("/venues/:id", venueIdValidator, getVenueForReview);
router.patch("/venues/:id/approve", venueIdValidator, approveVenue);
router.patch("/venues/:id/reject", rejectVenueValidator, rejectVenue);

// Bookings page
router.get("/bookings", listBookingsValidator, listBookings);
router.get("/bookings/:id", bookingIdValidator, getBookingDetails);

// Messages page ("Contact us" inbox)
router.get("/messages", listMessagesValidator, listMessages);
router.patch("/messages/:id", updateMessageValidator, updateMessageStatus);
router.delete("/messages/:id", messageIdValidator, deleteMessage);

module.exports = router;
