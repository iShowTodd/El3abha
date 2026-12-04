const { body } = require("express-validator");

const validate = require("../middlewares/validateErrors.middleware");

// PATCH /users/profile
// Every field is optional (send only what changed), but if it is sent
// it must follow the same rules as signup (auth.validator.js).
exports.updateProfileValidator = [
  body("name")
    .optional()
    .trim()
    .isLength({ min: 2, max: 30 })
    .withMessage("Name must be 2-30 characters"),

  body("email")
    .optional()
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage("Invalid email address"),

  body("phone")
    .optional()
    .trim()
    .isMobilePhone("ar-EG")
    .withMessage("Phone must be a valid Egyptian mobile number"),

  // role, password, isActive... can't be changed here
  body()
    .custom((value) => ["name", "email", "phone"].some((field) => value[field] !== undefined))
    .withMessage("Send at least one of: name, email, phone"),

  validate,
];
