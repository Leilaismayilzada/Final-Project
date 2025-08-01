const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, default: "guest" },
    shippingAddress: {
      fullName: String,
      address: String,
      city: String,
      phone: String,
    },
    items: [
      {
        name: String,
        quantity: Number,
        price: Number,
        color: String,
        size: String,
        imageUrl: String,
      },
    ],
    totalPrice: { type: Number, required: true },
    status: { type: String, default: "pending" },
    payment: {
      customer_email: String,
      payment_status: String,
      amount_total: Number,
      currency: String,
      card_last4: String,
      card_brand: String,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", orderSchema);
