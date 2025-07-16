const productSchema = require("../../Schema/MainProductsSchema/MainProductsSchema");
const productSizeSchema = require("../../Schema/MainProductsSchema/MainProductsSizes");
const productCategorySchema = require("../../Schema/MainProductsSchema/MainProductsCategory");
const colorSchema = require("../../Schema/MainProductsSchema/MainProductsColors");
const productVariantSchema = require("../../Schema/MainProductsSchema/ProductVariant");
const mongoose = require("mongoose");

const getProductController = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  try {
    const pipeline = [
      {
        $lookup: {
          from: "productvariants", // collection adı (MongoDB-də lowercase və plural olma ehtimalı)
          localField: "_id",
          foreignField: "productId",
          as: "variants"
        }
      },
      {
        $lookup: {
          from: "productcategories",
          localField: "categoryId",
          foreignField: "_id",
          as: "category"
        }
      },
      {
        $unwind: { path: "$category", preserveNullAndEmptyArrays: true }
      },
      {
        $sort: { createdAt: -1 }
      },
      {
        $skip: skip
      },
      {
        $limit: limit
      }
    ];

    const products = await productSchema.aggregate(pipeline);
    const total = await productSchema.countDocuments();

    res.status(200).json({
      data: products,
      total: Math.ceil(total / limit),
      page,
      limit,
      message: "Products fetched successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching products",
      error: error.message
    });
  }
};

const createProductController = async (req, res) => {
  const {
    name,
    code,
    description,
    imageUrl,
    price,
    discountPrice,
    hoverImgUrl,
    categoryId,
    variants, 
  } = req.body;

  try {
    const productCategory = await productCategorySchema.findById(categoryId);
    if (!productCategory) {
      return res.status(400).json({ message: "Category not found" });
    }

    const newProduct = new productSchema({
      names,
      code,
      description,
      price,
      discountPrice,
      imageUrl,
      hoverImgUrl,
      categoryId: productCategory._id,
    });

    await newProduct.save();

    const createdVariants = [];

    for (const variant of variants) {
      const { colorId, sizeId, price, discountPrice, imageUrl, hoverImgUrl, stock } = variant;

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
        description,
        categoryId: productCategory._id,
      });

      await newVariant.save();
      createdVariants.push(newVariant);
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

const deleteProductController = async (req, res) => {
  const { id } = req.params;
  const deleteProduct = await productSchema.findByIdAndDelete(id);
  if (deleteProduct) {
    return res.status(200).json({
      data: deleteProduct,
      message: "Product delete is success",
    });
  }
};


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
          as: "variants"
        }
      },
      {
        $match: {
          "variants.colorId": mongoose.Types.ObjectId.createFromHexString(colorId)
        }
      },
      {
        $skip: skip
      },
      {
        $limit: limit
      }
    ];

    const products = await productSchema.aggregate(pipeline);

    const total = await productSchema.aggregate([
      {
        $lookup: {
          from: "productvariants",
          localField: "_id",
          foreignField: "productId",
          as: "variants"
        }
      },
      {
        $match: {
          "variants.colorId": mongoose.Types.ObjectId.createFromHexString(colorId)
        }
      },
      {
        $count: "count"
      }
    ]);

    const totalCount = total[0]?.count || 0;

    res.status(200).json({
      data: products,
      total: Math.ceil(totalCount / limit),
      page,
      limit,
      message: "Filtered products by variant color"
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching filtered products",
      error: error.message
    });
  }
};
module.exports = { getProductController, createProductController ,deleteProductController,getProductsByVariantColor};
