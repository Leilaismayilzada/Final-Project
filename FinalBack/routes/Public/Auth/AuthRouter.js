const express = require("express");
const router = express.Router();
const authMiddleware = require("../../../middlewares/authMiddleware");
const upload = require("../../../config/multerConfig"); // ✅ Düzgün import

const {
  getAuthController,
  getAuthByIdController,
  AuthLoginController,
  AuthLogoutController,
  RegisterController,
  getProfileController,
  updateProfileController,
  getProfileByIdController,
} = require("../../../controllers/Auth/AuthController");

router.get("/", getAuthController);
router.get("/:id", getAuthByIdController);
router.post("/register", upload.single("profileImage"), RegisterController);
router.post("/login", AuthLoginController);
router.post("/logout", AuthLogoutController);
router.get("/user/:id", getProfileByIdController);

router.get("/me", getProfileController);
router.patch(
  "/update-profile/:id",
  upload.single("profileImage"),
  updateProfileController,
);

module.exports = router;
