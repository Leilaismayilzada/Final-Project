const {
  createOrder,
  getAllOrders,
  updateOrderStatus,
} = require("../../../controllers/Order/OrderController");

const router = require("express").Router();

router.post("/", createOrder);
router.get("/", getAllOrders);
router.patch("/:id/status", updateOrderStatus);

module.exports = router;
