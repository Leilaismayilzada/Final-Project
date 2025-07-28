const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    shippingAddress: {
      fullName: { type: String },
      address: { type: String },
      city: { type: String },
      phone: { type: String },
    },
    items: [
      {
        name: String,
        quantity: Number,
        price: Number,
        color: String,
        size: String,
        imageUrl: String, // <-- şəkil linki
      },
    ],
    totalPrice: { type: Number, required: true },
    status: { type: String, default: "pending" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", orderSchema);
