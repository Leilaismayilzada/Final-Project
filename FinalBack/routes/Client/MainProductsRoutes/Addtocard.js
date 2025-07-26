const express = require("express");
const router = express.Router();
const { addToCart } = require("../../../controllers/MainProducts/AddToCard");

router.post("/add", addToCart);

module.exports = router;
