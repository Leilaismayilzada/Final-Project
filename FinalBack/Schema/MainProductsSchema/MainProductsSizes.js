const mongoose = require("mongoose");

const productSizeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "product",
  },
});

module.exports = mongoose.model("productSize", productSizeSchema);
