const { param, query } = require("express-validator");

const validate = require("../middlewares/validateErrors.middleware");

const SPORTS = ["football", "padel", "basketball", "tennis", "squash", "volleyball"];

// GET /favorites?sport=football
exports.getFavoritesValidator = [
  query("sport")
    .optional()
    .isIn(SPORTS)
    .withMessage(`sport must be one of: ${SPORTS.join(", ")}`),
  validate,
];

// POST /favorites/:venueId  and  DELETE /favorites/:venueId
exports.venueIdValidator = [
  param("venueId")
    .isInt({ min: 1, max: 2147483647 }) // bigger ids crash the database query
    .withMessage("Invalid venueId"),
  validate,
];
