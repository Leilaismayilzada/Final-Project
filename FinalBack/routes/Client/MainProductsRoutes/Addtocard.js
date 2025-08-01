const express = require("express");
const router = express.Router();
const {
  addToCart,
  updateCartItem,
  removeCartItem,
} = require("../../../controllers/MainProducts/AddToCard");
const auth = require("../../../middlewares/authMiddleware");
const role = require("../../../middlewares/roleMiddleware");

router.post("/add", addToCart);
router.put("/update/:itemId", updateCartItem); // ✅ edit
router.delete("/remove/:itemId", removeCartItem); // ✅ delete

module.exports = router;
