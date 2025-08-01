// controllers/order/stockAndCart.js
const ProductVariant = require("../../Schema/MainProductsSchema/ProductVariant");
const CartItem = require("../../Schema/Order/Cart");

const updateStockAndClearCart = async (req, res) => {
  try {
    const { items, userId } = req.body;

    // 1. Stokları azaldırıq
    for (const item of items) {
      const variant = await ProductVariant.findById(item.variantId);
      if (!variant) continue;
      if (variant.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for product variant ${item.variantId}`,
        });
      }

      variant.stock -= item.quantity;
      await variant.save();
    }

    // 2. İstifadəçinin səbətini təmizləyirik
    await CartItem.deleteMany({ userId });

    res.status(200).json({
      success: true,
      message: "Stock updated and cart cleared successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { updateStockAndClearCart };
