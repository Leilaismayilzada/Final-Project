const mongoose = require("mongoose");
const productSchema = require("../../Schema/MainProductsSchema/MainProductsSchema");
const productSizeSchema = require("../../Schema/MainProductsSchema/MainProductsSizes");
const productCategorySchema = require("../../Schema/MainProductsSchema/MainProductsCategory");
const colorSchema = require("../../Schema/MainProductsSchema/MainProductsColors");
const productVariantSchema = require("../../Schema/MainProductsSchema/ProductVariant");


// GET all products with variants + color + size + category
const getProductController = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  try {
    const pipeline = [
      {
        $lookup: {
          from: "productvariants",
          localField: "_id",
          foreignField: "productId",
          as: "variants",
        },
      },
      {
        $unwind: { path: "$variants", preserveNullAndEmptyArrays: true },
      },
      {
        $lookup: {
          from: "productcolors",
          localField: "variants.colorId",
          foreignField: "_id",
          as: "variants.color",
        },
      },
      {
        $unwind: { path: "$variants.color", preserveNullAndEmptyArrays: true },
      },
      {
        $lookup: {
          from: "productsizes",
          localField: "variants.sizeId",
          foreignField: "_id",
          as: "variants.size",
        },
      },
      {
        $unwind: { path: "$variants.size", preserveNullAndEmptyArrays: true },
      },
      {
        $lookup: {
          from: "productcategories",
          localField: "categoryId",
          foreignField: "_id",
          as: "category",
        },
      },
      {
        $unwind: { path: "$category", preserveNullAndEmptyArrays: true },
      },
      { $sort: { createdAt: -1 } },
      { $skip: skip },
      { $limit: limit },
      {
        $group: {
          _id: "$_id",
          name: { $first: "$name" },
          description: { $first: "$description" },
          descriptionAlt: { $first: "$descriptionAlt" },
          descriptionModel: { $first: "$descriptionModel" },
          imageUrl: { $first: "$imageUrl" },
          hoverImgUrl: { $first: "$hoverImgUrl" },
          price: { $first: "$price" },
          discountPrice: { $first: "$discountPrice" },
          category: { $first: "$category" },
          variants: {
            $push: {
              imageUrl: "$variants.imageUrl",
              hoverImgUrl: "$variants.hoverImgUrl",
              stock: "$variants.stock",
              color: "$variants.color",
              size: "$variants.size",
            },
          },
        },
      },
    ];

    const products = await productSchema.aggregate(pipeline);
    const total = await productSchema.countDocuments();

    res.status(200).json({
      data: products,
      total: Math.ceil(total / limit),
      page,
      limit,
      message: "Products fetched successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching products",
      error: error.message,
    });
  }
};


// CREATE product + variants
const createProductController = async (req, res) => {
  const {
    name,
    description,
    descriptionAlt,
    descriptionModel,
    imageUrl,
    hoverImgUrl,
    price,
    discountPrice,
    categoryId,
    variants,
  } = req.body;

  try {
    const productCategory = await productCategorySchema.findById(categoryId);
    if (!productCategory) {
      return res.status(400).json({ message: "Category not found" });
    }

    const newProduct = new productSchema({
      name,
      description,
      descriptionAlt,
      descriptionModel,
      price,
      discountPrice,
      imageUrl,
      hoverImgUrl,
      categoryId,
    });

    await newProduct.save();

    const createdVariants = [];

    for (const variant of variants) {
      const { colorId, sizeId, imageUrl, hoverImgUrl, stock } = variant;

      if (!colorId || !sizeId || !stock) continue;

      const color = await colorSchema.findById(colorId);
      const size = await productSizeSchema.findById(sizeId);

      if (!color || !size) continue;

      const newVariant = new productVariantSchema({
        productId: newProduct._id,
        colorId,
        sizeId,
        imageUrl,
        hoverImgUrl,
        stock,
      });

      try {
        await newVariant.save();
        createdVariants.push(newVariant);
      } catch (variantErr) {
        console.error("Variant creation failed:", variantErr.message);
      }
    }

    res.status(201).json({
      data: {
        product: newProduct,
        variants: createdVariants,
      },
      message: "Product and variants created successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Product not created",
      error: error.message,
    });
  }
};


// DELETE product by ID
const deleteProductController = async (req, res) => {
  const { id } = req.params;
  try {
    const deleteProduct = await productSchema.findByIdAndDelete(id);
    if (!deleteProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    await productVariantSchema.deleteMany({ productId: id });

    return res.status(200).json({
      data: deleteProduct,
      message: "Product and its variants deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting product",
      error: error.message,
    });
  }
};


// GET products filtered by colorId
const getProductsByVariantColor = async (req, res) => {
  const { colorId } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  if (!colorId) {
    return res.status(400).json({ message: "colorId is required" });
  }

  try {
    const pipeline = [
      {
        $lookup: {
          from: "productvariants",
          localField: "_id",
          foreignField: "productId",
          as: "variants",
        },
      },
      {
        $match: {
          "variants.colorId": new mongoose.Types.ObjectId(colorId),
        },
      },
      { $skip: skip },
      { $limit: limit },
    ];

    const products = await productSchema.aggregate(pipeline);

    const total = await productSchema.aggregate([
      {
        $lookup: {
          from: "productvariants",
          localField: "_id",
          foreignField: "productId",
          as: "variants",
        },
      },
      {
        $match: {
          "variants.colorId": new mongoose.Types.ObjectId(colorId),
        },
      },
      {
        $count: "count",
      },
    ]);

    const totalCount = total[0]?.count || 0;

    res.status(200).json({
      data: products,
      total: Math.ceil(totalCount / limit),
      page,
      limit,
      message: "Filtered products by variant color",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching filtered products",
      error: error.message,
    });
  }
};


// EXPORT ALL
module.exports = {
  getProductController,
  createProductController,
  deleteProductController,
  getProductsByVariantColor,
};
