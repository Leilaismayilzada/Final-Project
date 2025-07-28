// controllers/searchController.js
const Product = require("../../Schema/MainProductsSchema/MainProductsSchema");

const searchController = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ message: "No query provided" });

    const products = await Product.find({
      name: { $regex: q, $options: "i" },
      isDeleted: false,
    }).limit(10);

    res.status(200).json(products);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { searchController };
