const express = require("express");
const router = express.Router();

const {
  getAuthController,
  getAuthByIdController,
  AuthLoginController,
  AuthLogoutController,
  RegisterController,
} = require("../../../controllers/Auth/AuthController");

const {
  getMe,
  updateProfile,
} = require("../../../controllers/Auth/userController");

const upload = require("../../../middlewares/upload"); // multer middleware

router.get("/", getAuthController);
router.get("/:id", getAuthByIdController);
router.post("/register", upload.single("profileImage"), RegisterController);
router.post("/login", AuthLoginController);
router.post("/logout", AuthLogoutController);

module.exports = router;
