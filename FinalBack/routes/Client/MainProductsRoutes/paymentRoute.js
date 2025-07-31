const express = require("express");
const {
  createPaymentSession,
  getStripeSession,
} = require("../../../controllers/Order/paymentController");
const router = express.Router();

const auth = require("../../../middlewares/authMiddleware");
const role = require("../../../middlewares/roleMiddleware");

router.post("/checkout", auth, role(["client"]), createPaymentSession);

router.get("/session/:id", auth, role(["client"]), getStripeSession);

module.exports = router;
