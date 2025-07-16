const mongoose = require("mongoose");

const productVariantSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "products",
      required: true,
    },
    imageUrl: { type: String },
    hoverImgUrl: { type: String },
    stock: { type: Number, required: true },
    colorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "productColor",
      required: true,
    },
    sizeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "productSize",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("productVariants", productVariantSchema);
