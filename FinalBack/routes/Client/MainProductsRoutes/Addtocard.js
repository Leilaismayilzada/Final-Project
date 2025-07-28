const express = require("express");
const router = express.Router();
const {
  addToCart,
  updateCartItem,
  removeCartItem,
} = require("../../../controllers/MainProducts/AddToCard");
const auth = require("../../../middlewares/authMiddleware");
const role = require("../../../middlewares/roleMiddleware");
router.post("/add", auth, role(["client"]), addToCart);
router.put("/update/:itemId", auth, role(["client"]), updateCartItem); // ✅ edit
router.delete("/remove/:itemId", auth, role(["client"]), removeCartItem); // ✅ delete

module.exports = router;
