const productSizechema = require("../../Schema/MainProductsSchema/MainProductsSizes");
const getProductSizeController = async (req, res) => {
  const productSize = await productSizechema.find();
  if (productSize.length > 0) {
    res.status(200).json({
      data: productSize,
      message: "data fetching successfully",
    });
  } else {
    res.status(200).json({
      data: [],
      message: "data fetching successfully",
    });
  }
};
const createProductSizeController = async (req, res) => {
  const { name } = req.body;
  const newSize = new productSizechema({
    name: name,
  });
  if (newSize) {
    newSize.save();
    res.status(201).json({
      data: newSize,
      success: true,
    });
  } else {
    res.status(400).json({
      message: "something went wrong",
    });
  }
};
module.exports = { getProductSizeController, createProductSizeController };
