const Cart = require("../../Schema/AddToCard/AddToCard.js");

const addToCart = async (req, res) => {
  try {
    const { productId, variantId, quantity } = req.body;
    const userId = req.user.id;

    if (!productId || !variantId || !quantity) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Yoxla əgər artıq varsa, quantity artır
    const existingItem = await Cart.findOne({
      user: userId,
      product: productId,
      variant: variantId,
    });

    if (existingItem) {
      existingItem.quantity += quantity;
      await existingItem.save();
      return res
        .status(200)
        .json({ message: "Quantity updated", success: true });
    }

    const newCartItem = new Cart({
      user: userId,
      product: productId,
      variant: variantId,
      quantity,
    });

    await newCartItem.save();

    return res
      .status(201)
      .json({ message: "Item added to cart", success: true });
  } catch (error) {
    return res.status(500).json({ message: "Server error", success: false });
  }
};

const updateCartItem = async (req, res) => {
  try {
    const itemId = req.params.itemId;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: "Invalid quantity" });
    }

    const updated = await Cart.findByIdAndUpdate(
      itemId,
      { quantity },
      { new: true },
    );

    if (!updated) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: "Update error", error: err.message });
  }
};

const removeCartItem = async (req, res) => {
  try {
    const itemId = req.params.itemId;

    const deleted = await Cart.findByIdAndDelete(itemId);

    if (!deleted) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json({ message: "Item removed" });
  } catch (err) {
    res.status(500).json({ message: "Delete error", error: err.message });
  }
};
module.exports = { addToCart, removeCartItem, updateCartItem };
