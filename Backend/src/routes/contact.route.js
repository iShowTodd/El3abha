const { Router } = require("express");

const { optionalAuth } = require("../middlewares/auth.middleware");
const rateLimit = require("../middlewares/rateLimit.middleware");
const { sendMessageValidator } = require("../validators/contact.validator");
const { sendMessage } = require("../controllers/contact.controller");

const router = Router();

// "Contact us" form: guests and signed in users (linked to their account).
// Limited so one person can't flood the support inbox.
router.post(
  "/",
  optionalAuth,
  rateLimit({
    max: 5,
    windowMinutes: 15,
    message: "You've sent several messages already. Please wait a few minutes before sending another.",
  }),
  sendMessageValidator,
  sendMessage,
);

module.exports = router;
