const express = require("express");
const router = express.Router();

const auth = require("../../../middlewares/authMiddleware");
const role = require("../../../middlewares/roleMiddleware");
const {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} = require("../../../controllers/MainProducts/wishlist.controller");

router.get("/:userId", getWishlist);
router.post("/", addToWishlist);
router.delete("/", removeFromWishlist);

module.exports = router;
