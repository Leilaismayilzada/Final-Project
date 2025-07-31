const { getUserOrders } = require("../../../controllers/Order/OrderController");

const router = require("express").Router();
const auth = require("../../../middlewares/authMiddleware");
const role = require("../../../middlewares/roleMiddleware");

router.get("/user/:userId", auth, role(["client"]), getUserOrders);

module.exports = router;
