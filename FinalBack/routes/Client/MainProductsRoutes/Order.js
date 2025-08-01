const {
  updateStockAndClearCart,
} = require("../../../controllers/MainProducts/updateStockAndClearCartController");
const {
  getUserOrders,
  updateOrderStatus,
  getAllOrders,
  createOrder,
} = require("../../../controllers/Order/OrderController");

const router = require("express").Router();
const auth = require("../../../middlewares/authMiddleware");
const role = require("../../../middlewares/roleMiddleware");

router.post("/", createOrder);
router.get("/", getAllOrders);
router.patch("/:id/status", updateOrderStatus);
router.get("/user/:userId", getUserOrders);
router.post("/stock-update", updateStockAndClearCart);

module.exports = router;
