const express = require("express");
const {
  createPaymentSession,
  getStripeSession,
} = require("../../../controllers/Order/paymentController");
const router = express.Router();

const auth = require("../../../middlewares/authMiddleware");
const role = require("../../../middlewares/roleMiddleware");

router.post("/checkout", createPaymentSession);

router.get("/session/:id", getStripeSession);

module.exports = router;
