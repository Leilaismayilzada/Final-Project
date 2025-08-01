// 📁 Schema/Cart/CartItem.js
const mongoose = require("mongoose");

const CartItemSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "products", // sənin yaratdığın product modeli
    },
    variantId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "ProductVariant", // əgər varsa
    },
    quantity: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("CartItem", CartItemSchema);
