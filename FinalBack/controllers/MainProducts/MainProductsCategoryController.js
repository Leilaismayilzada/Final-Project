const productCategorySchema = require("../../Schema/MainProductsSchema/MainProductsCategory");

const getCategoryContorller = async (req, res) => {
  const productCategories = await productCategorySchema.find();
  if (productCategories.length > 0) {
    res.status(200).json({
      data: productCategories,
      message: "data is success fetching",
    });
  } else {
    res.status(200).json({
      data: [],
      message: "data is fail",
    });
  }
};

const createCategory = (req, res) => {
  const { name, code } = req.body;
  const newCategory = new productCategorySchema({
    name: name,
    code: code,
  });
  if (newCategory) {
    newCategory.save();
    return res.status(201).json({
      data: newCategory,
    });
  }
};

module.exports = { getCategoryContorller, createCategory };
