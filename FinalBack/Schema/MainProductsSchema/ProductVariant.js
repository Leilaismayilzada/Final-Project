const mongoose = require("mongoose");

const productVariantSchema = new mongoose.Schema({
 productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref:"products",
    required:true
 },
  description: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
  },
  hoverImgUrl: {
    type: String,
  },
  stock:{
    type: Number,
    required: true,
  },
  colorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "productColor",
  },
  sizeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "productSize",
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "productCategory",
  },
});

module.exports = mongoose.model("productVariants", productVariantSchema);
