const mongoose = require('mongoose');

const BrandsSchema = new mongoose.Schema(
    {      imageUrl: { type: String, required: false },
    }  );
  
const Brands = mongoose.model('Brands', BrandsSchema);
module.exports = Brands;