const Wishlist = require("../../Schema/Wishlist/WishlistSchema");

const getWishlist = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId)
      return res.status(400).json({ message: "userId tələb olunur" });

    const wishlist = await Wishlist.findOne({ userId })
      .populate("items.productId")
      .populate("items.variantId");

    res.status(200).json(wishlist || { items: [] });
  } catch (err) {
    res.status(500).json({ message: "Wishlist alınmadı", error: err.message });
  }
};

const addToWishlist = async (req, res) => {
  try {
    const { userId, productId, variantId } = req.body;

    if (!userId || !productId) {
      return res
        .status(400)
        .json({ message: "userId və productId tələb olunur" });
    }

    let wishlist = await Wishlist.findOne({ userId });

    if (!wishlist) {
      wishlist = await Wishlist.create({
        userId,
        items: [{ productId, variantId }],
      });
    } else {
      const alreadyExists = wishlist.items.some(
        (item) =>
          item.productId.toString() === productId &&
          item.variantId?.toString() === variantId,
      );

      if (!alreadyExists) {
        wishlist.items.push({ productId, variantId });
        await wishlist.save();
      }
    }

    res.status(200).json({ message: "Əlavə olundu", wishlist });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Əlavə edilə bilmədi", error: err.message });
  }
};

const removeFromWishlist = async (req, res) => {
  try {
    const { userId, productId, variantId } = req.body;

    const wishlist = await Wishlist.findOneAndUpdate(
      { userId },
      {
        $pull: {
          items: {
            productId,
            ...(variantId && { variantId }),
          },
        },
      },
      { new: true },
    );

    res.status(200).json({ message: "Silindi", wishlist });
  } catch (err) {
    res.status(500).json({ message: "Silinmədi", error: err.message });
  }
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
