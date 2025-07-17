const productColorSchema = require("../../Schema/MainProductsSchema/MainProductsColors");

const getColorController = async (req, res) => {
  const colors = await productColorSchema.find();
  res.status(200).json({
    data: colors,
  });
};

const createColorController = async (req, res) => {
  try {
    const { name, code } = req.body;
    const createColor = new productColorSchema({ name, code });
    await createColor.save(); // ✅ await added
    res.status(201).json({ data: createColor });
  } catch (err) {
    res.status(500).json({ message: "Creation failed", error: err.message });
  }
};

const deleteColorController = async (req, res) => {
  const { id } = req.params;
  const deleteColor = await productColorSchema.findByIdAndDelete(id);
  if (deleteColor) {
    return res.status(200).json({
      data: deleteColor,
      message: "Color deleted successfully",
    });
  }
  return res.status(404).json({ message: "Color not found" });
};

const updateColorController = async (req, res) => {
  const { id } = req.params;
  const { name, code } = req.body;

  try {
    const updatedColor = await productColorSchema.findByIdAndUpdate(
      id,
      { name, code },
      { new: true }
    );
    if (!updatedColor) {
      return res.status(404).json({ message: "Color not found" });
    }
    res.status(200).json({ data: updatedColor });
  } catch (err) {
    res.status(500).json({ message: "Update failed", error: err.message });
  }
};

module.exports = {
  getColorController,
  createColorController,
  deleteColorController,
  updateColorController,
};
