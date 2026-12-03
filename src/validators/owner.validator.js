const { body, param, query } = require("express-validator");

const validate = require("../middlewares/validateErrors.middleware");

// ---------- reusable rules ----------

const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

const id = (field, label) =>
  param(field)
    .isInt({ min: 1, max: 2147483647 }) // bigger ids crash the database query
    .withMessage(`Invalid ${label}`);

const optionalDate = (field) =>
  query(field)
    .optional()
    .isDate({ format: "YYYY-MM-DD", strictMode: true })
    .withMessage(`${field} must be YYYY-MM-DD`);

const search = query("search")
  .optional()
  .isLength({ max: 100 })
  .withMessage("search is too long");

const paging = [
  query("page").optional().isInt({ min: 1 }).withMessage("page must be 1 or more"),
  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("limit must be a number between 1 and 100"),
];

const time = (field) =>
  body(field)
    .notEmpty()
    .withMessage(`${field} is required`)
    .bail()
    .matches(TIME_REGEX)
    .withMessage(`${field} must be HH:mm, e.g. 18:00`);

// ---------- validators per endpoint ----------

// GET /owners/bookings
exports.listBookingsValidator = [
  query("status")
    .optional()
    .isIn(["all", "pending", "upcoming", "completed", "cancelled", "rejected"])
    .withMessage("status must be all, pending, upcoming, completed, cancelled or rejected"),
  query("venueId").optional().isInt({ min: 1 }).withMessage("venueId must be a number"),
  optionalDate("from"),
  optionalDate("to"),
  search,
  ...paging,
  validate,
];

// PATCH /owners/bookings/:id/cancel
exports.cancelBookingValidator = [
  id("id", "booking id"),
  body("reason")
    .trim()
    .notEmpty()
    .withMessage("reason is required")
    .bail()
    .isLength({ min: 5, max: 500 })
    .withMessage("reason must be 5-500 characters"),
  validate,
];

// GET /owners/availability?venueId=&from=
exports.availabilityValidator = [
  query("venueId")
    .notEmpty()
    .withMessage("venueId is required")
    .bail()
    .isInt({ min: 1, max: 2147483647 })
    .withMessage("venueId must be a number"),
  optionalDate("from"),
  validate,
];

// POST /owners/venues/:id/blocks
exports.createBlockValidator = [
  id("id", "venue id"),
  body("date")
    .notEmpty()
    .withMessage("date is required")
    .bail()
    .isDate({ format: "YYYY-MM-DD", strictMode: true })
    .withMessage("date must be YYYY-MM-DD")
    .bail()
    .custom((value) => value >= new Date().toLocaleDateString("en-CA"))
    .withMessage("date can't be in the past"),
  time("startTime"),
  time("endTime")
    .bail()
    .custom((value, { req }) => value !== req.body.startTime)
    .withMessage("endTime must differ from startTime"),
  body("reason")
    .trim()
    .notEmpty()
    .withMessage("reason is required")
    .bail()
    .isLength({ min: 2, max: 200 })
    .withMessage("reason must be 2-200 characters"),
  validate,
];

// DELETE /owners/blocks/:id
exports.blockIdValidator = [id("id", "block id"), validate];

// GET /owners/earnings?month=2026-12
exports.earningsValidator = [
  query("month")
    .optional()
    .matches(/^\d{4}-(0[1-9]|1[0-2])$/)
    .withMessage("month must be YYYY-MM, e.g. 2026-12"),
  ...paging,
  validate,
];

// GET /owners/venues
exports.listVenuesValidator = [
  query("status")
    .optional()
    .isIn(["all", "active", "pending", "paused", "rejected"])
    .withMessage("status must be all, active, pending, paused or rejected"),
  search,
  ...paging,
  validate,
];

// GET /owners/venues/:id
exports.venueIdValidator = [id("id", "venue id"), validate];

// POST /owners/venues/:id/photos
exports.addPhotosValidator = [
  id("id", "venue id"),
  body("images")
    .custom((_, { req }) => req.files && req.files.length > 0)
    .withMessage("Send at least one photo in the images field"),
  validate,
];

// DELETE /owners/venues/:id/photos/:photoId
exports.photoIdValidator = [id("id", "venue id"), id("photoId", "photo id"), validate];
