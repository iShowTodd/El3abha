const { Router } = require("express");

const {
  uploadProfilePicture,
  deleteProfilePicture,
  getUserProfile,
  updateUserProfile,
  deleteUserProfile,
} = require("../controllers/user.controller");

const { changePassword } = require("../controllers/auth.controller");

const { protect } = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");

const router = Router();

router.use(protect);

router.get("/profile", getUserProfile);
router.patch("/profile", updateUserProfile);
router.delete("/profile", deleteUserProfile);
router.patch("/changePassword", changePassword);

router.post(
  "/profile/picture",
  upload.single("profilePicture"),
  uploadProfilePicture,
);
router.delete("/profile/picture", deleteProfilePicture);

module.exports = router;
