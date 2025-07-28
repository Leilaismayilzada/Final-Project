const { getUserOrders } = require("../../../controllers/Order/OrderController");

const router = require("express").Router();

router.get("/user/:userId", getUserOrders);

module.exports = router;
