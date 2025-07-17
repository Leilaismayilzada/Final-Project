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

const deleteCategoryController = async (req, res) => {
  const { id } = req.params;
  const deleteCategory = await productCategorySchema.findByIdAndDelete(id);
  if (deleteCategory) {
    return res.status(200).json({
      data: deleteCategory,
      message: "Category deleted successfully",
    });
  }
  return res.status(404).json({ message: "Category not found" });
};

const updateCategoryController = async (req, res) => {
  const { id } = req.params;
  const { name, code } = req.body;

  try {
    const updatedCategory = await productCategorySchema.findByIdAndUpdate(
      id,
      { name, code },
      { new: true }
    );
    if (!updatedCategory) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.status(200).json({ data: updatedCategory });
  } catch (err) {
    res.status(500).json({ message: "Update failed", error: err.message });
  }
};


module.exports = { getCategoryContorller, createCategory,deleteCategoryController,updateCategoryController };
