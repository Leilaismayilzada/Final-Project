const productSchema = require("../../Schema/MainProductsSchema/MainProductsSchema");
const productSizeSchema = require("../../Schema/MainProductsSchema/MainProductsSizes");
const productCategorySchema = require("../../Schema/MainProductsSchema/MainProductsCategory");
const productColorSchema = require("../../Schema/MainProductsSchema/MainProductsColors");

const getProductController = async (req, res) => {
  const q = req.query.q || "";
  let page = req.query.page || 1;
  let limit = req.query.limit || 10;
  const query = { $or: [{ name: { $regex: q, $options: "i" } }] };

  const skip = (page - 1) * limit || 0;
  try {
    const products = await productSchema
      .find(query)
      .limit(limit)
      .skip(skip)
      .populate("categoryId", "name")
      .populate("colorId", "name")
      .populate("sizeId", "name")

      .populate("categoryId")
      .populate("sizeId")
      .populate("colorId");

    res.status(200).json({
      data: products,
      total: Math.ceil(products.length / limit),
      page: page,
      limit: limit,
      message: "Products fetched successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching products",
      error: error.message,
    });
  }
};

const createProductController = async (req, res) => {
  const {
    name,
    code,
    count,
    description,
    imageUrl,
    price,
    sizeId,
    categoryId,
    colorId,
  } = req.body;

  const productSize = await productSizeSchema.findOne({
    _id: sizeId,
  });
  const productColor = await colorSchema.findOne({
    _id: colorId,
  });
  const productCategory = await productCategorySchema.findOne({
    _id: categoryId,
  });

  const newProduct = new productSchema({
    name: name,
    code: code,
    count: count,
    description: description,
    imageUrl: imageUrl,
    price: price,
    categoryId: productCategory,
    colorId: productColor,
    sizeId: productSize,
  });
  if (newProduct) {
    res.status(201).json({
      data: newProduct,
      message: "product created successfully",
    });
    newProduct.save();
  } else {
    res.status(400).json({
      message: "product not created",
    });
  }
};

module.exports = { getProductController, createProductController };
