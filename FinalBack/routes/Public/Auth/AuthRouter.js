// routes/Public/publicRoutes.js
const {
  getAuthController,
  getAuthByIdController,
  AuthLoginController,
  AuthLogoutController,
  RegisterController,
} = require("../../../controllers/Auth/AuthController");

const router = require("express").Router();

router.get("/", getAuthController);
router.get("/:id", getAuthByIdController);
router.post("/register", RegisterController);
router.post("/login", AuthLoginController);
router.post("/logout", AuthLogoutController);

module.exports = router;
