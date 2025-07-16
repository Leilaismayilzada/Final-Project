const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  description: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: false,
  },

  imageUrl: {
    type: String,
  },
  hoverImgUrl: {
    type: String,
  },
  price: {
    type: Number,
    required: true,
  },
  discountPrice: {
    type: Number,
    required: false,
  },
  //,
  // colorId: {
  //   type: mongoose.Schema.Types.ObjectId,
  //   ref: "productColor",
  // },
  // sizeId: {
  //   type: mongoose.Schema.Types.ObjectId,
  //   ref: "productSize",
  // },
  // categoryId: {
  //   type: mongoose.Schema.Types.ObjectId,
  //   ref: "productCategory",
  // },
});

module.exports = mongoose.model("products", productSchema);
