const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    descriptionModel: { type: String, required: true },
    imageUrl: { type: String },
    hoverImgUrl: { type: String },
    price: { type: Number, required: true },
    discountPrice: { type: Number },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "productCategory",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("products", productSchema);
