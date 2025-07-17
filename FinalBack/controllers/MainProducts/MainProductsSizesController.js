const productSizechema = require("../../Schema/MainProductsSchema/MainProductsSizes");

// Get all sizes
const getProductSizeController = async (req, res) => {
  const productSize = await productSizechema.find();
  res.status(200).json({
    data: productSize,
    message: "Data fetched successfully",
  });
};

// Create new size
const createProductSizeController = async (req, res) => {
  const { name } = req.body;
  try {
    const newSize = new productSizechema({ name });
    await newSize.save();
    res.status(201).json({
      data: newSize,
      success: true,
    });
  } catch (error) {
    res.status(400).json({ message: "Something went wrong" });
  }
};

// Delete size
const deleteSizeController = async (req, res) => {
  const { id } = req.params;
  const deleteSize = await productSizechema.findByIdAndDelete(id);
  if (deleteSize) {
    return res.status(200).json({
      data: deleteSize,
      message: "Size deleted successfully",
    });
  }
  return res.status(404).json({ message: "Size not found" });
};

// Update size
const updateSizesController = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  try {
    const updatedSize = await productSizechema.findByIdAndUpdate(
      id,
      { name },
      { new: true }
    );
    if (!updatedSize) {
      return res.status(404).json({ message: "Size not found" });
    }
    res.status(200).json({ data: updatedSize });
  } catch (err) {
    res.status(500).json({ message: "Update failed", error: err.message });
  }
};

module.exports = {
  getProductSizeController,
  createProductSizeController,
  deleteSizeController,
  updateSizesController,
};
