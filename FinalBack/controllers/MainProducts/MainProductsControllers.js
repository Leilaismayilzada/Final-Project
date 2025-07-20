const mongoose = require("mongoose");
const productSchema = require("../../Schema/MainProductsSchema/MainProductsSchema");
const productSizeSchema = require("../../Schema/MainProductsSchema/MainProductsSizes");
const productCategorySchema = require("../../Schema/MainProductsSchema/MainProductsCategory");
const colorSchema = require("../../Schema/MainProductsSchema/MainProductsColors");
const productVariantSchema = require("../../Schema/MainProductsSchema/ProductVariant");


const getProductController = async (req, res) => {
  const { color, size, category, maxPrice, inStock } = req.query;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 9;
  const skip = (page - 1) * limit;
  const sort = req.query.sort || "az";

  let sortStage = { createdAt: -1 };
  if (sort === "az") sortStage = { name: 1 };
  else if (sort === "za") sortStage = { name: -1 };
  else if (sort === "low-high") sortStage = { discountPrice: 1 };
  else if (sort === "high-low") sortStage = { discountPrice: -1 };

  try {
    const baseStages = [
      // Variant lookup
      {
        $lookup: {
          from: "productvariants",
          let: { productId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: { $eq: ["$productId", "$$productId"] },
              },
            },
            {
              $lookup: {
                from: "productcolors",
                localField: "colorId",
                foreignField: "_id",
                as: "color",
              },
            },
            { $unwind: { path: "$color", preserveNullAndEmptyArrays: true } },
            {
              $lookup: {
                from: "productsizes",
                localField: "sizeId",
                foreignField: "_id",
                as: "size",
              },
            },
            { $unwind: { path: "$size", preserveNullAndEmptyArrays: true } },
          ],
          as: "variants",
        },
      },

      // Category lookup
      {
        $lookup: {
          from: "productcategories",
          localField: "categoryId",
          foreignField: "_id",
          as: "category",
        },
      },
      { $unwind: { path: "$category", preserveNullAndEmptyArrays: true } },

      {
        $addFields: {
          realPrice: {
            $cond: [
              {
                $and: [
                  { $ifNull: ["$discountPrice", false] },
                  { $gt: ["$discountPrice", 0] },
                ],
              },
              "$discountPrice",
              "$price",
            ],
          },
        },
      },

      {
        $match: {
          ...(category && {
            "category._id": new mongoose.Types.ObjectId(category),
          }),
          ...(maxPrice && !isNaN(Number(maxPrice)) && {
            realPrice: { $lte: Number(maxPrice) },
          }),
        },
      },
      {
        $addFields: {
          variants: {
            $filter: {
              input: "$variants",
              as: "variant",
              cond: {
                $and: [
                  color
                    ? {
                        $eq: [
                          "$$variant.color._id",
                          new mongoose.Types.ObjectId(color),
                        ],
                      }
                    : { $literal: true },
                  size
                    ? {
                        $eq: [
                          "$$variant.size._id",
                          new mongoose.Types.ObjectId(size),
                        ],
                      }
                    : { $literal: true },
                  inStock === "true"
                    ? { $gt: ["$$variant.stock", 0] }
                    : { $literal: true },
                ],
              },
            },
          },
        },
      },

      { $match: { variants: { $ne: [] } } },
      {
        $group: {
          _id: "$_id",
          doc: { $first: "$$ROOT" },
        },
      },
      { $replaceRoot: { newRoot: "$doc" } },
    ];

    const dataPromise = productSchema.aggregate([
      ...baseStages,
      { $sort: sortStage },
      { $skip: skip },
      { $limit: limit },
    ]);

    const countPromise = productSchema.aggregate([
      ...baseStages,
      { $count: "count" },
    ]);

    const [data, totalArr] = await Promise.all([dataPromise, countPromise]);
    const totalDocs = totalArr[0]?.count ?? 0;
    const totalPages = Math.max(1, Math.ceil(totalDocs / limit));

   

    res.status(200).json({
      data,
      total: totalPages,
      page,
      limit,
      message: "Filtered products fetched",
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Fetch error", error: error.message });
  }
};



const getMaxPriceController = async (req, res) => {
  try {
    const result = await productSchema.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: null,
          maxPrice: { $max: "$discountPrice" }, // və ya "$price"
        },
      },
    ]);
    const maxPrice = result[0]?.maxPrice || 100;
    res.json(maxPrice);
  } catch (error) {
    res.status(500).json({ message: "Failed to get max price", error });
  }
};






const getProductById = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: "Invalid id" });

  try {
    const pipeline = [
      { $match: { _id: new mongoose.Types.ObjectId(id) } },
      {
        $lookup: {
          from: "productvariants",
          let: { productId: "$_id" },
          pipeline: [
            { $match: { $expr: { $eq: ["$productId", "$$productId"] } } },
            {
              $lookup: {
                from: "productcolors",
                localField: "colorId",
                foreignField: "_id",
                as: "color",
              },
            },
            { $unwind: { path: "$color", preserveNullAndEmptyArrays: true } },
            {
              $lookup: {
                from: "productsizes",
                localField: "sizeId",
                foreignField: "_id",
                as: "size",
              },
            },
            { $unwind: { path: "$size", preserveNullAndEmptyArrays: true } },
          ],
          as: "variants",
        },
      },
      {
        $lookup: {
          from: "productcategories",
          localField: "categoryId",
          foreignField: "_id",
          as: "category",
        },
      },
      { $unwind: { path: "$category", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: "brands",
          localField: "brandId",
          foreignField: "_id",
          as: "brand",
        },
      },
      { $unwind: { path: "$brand", preserveNullAndEmptyArrays: true } },
      { $limit: 1 },
    ];

    const result = await productSchema.aggregate(pipeline);
    if (!result.length) return res.status(404).json({ message: "Product not found" });

    res.status(200).json(result[0]);
  } catch (error) {
    res.status(500).json({ message: "Error fetching product", error: error.message });
  }
};

const createProductController = async (req, res) => {
  const { name, descriptionModel, imageUrl, hoverImgUrl, price, discountPrice, categoryId, variants = [] } = req.body;

  try {
    const category = await productCategorySchema.findById(categoryId);
    if (!category) return res.status(400).json({ message: "Category not found" });

    const product = await productSchema.create({ name, descriptionModel, imageUrl, hoverImgUrl, price, discountPrice, categoryId });

    const createdVariants = [];
    for (const v of variants) {
      const { colorId, sizeId, imageUrl: vImg, hoverImgUrl: vHover, stock } = v;
      if (!colorId || !sizeId || stock == null) continue;

      const [color, size] = await Promise.all([colorSchema.findById(colorId), productSizeSchema.findById(sizeId)]);
      if (!color || !size) continue;

      const variant = await productVariantSchema.create({ productId: product._id, colorId, sizeId, imageUrl: vImg, hoverImgUrl: vHover, stock });
      createdVariants.push(variant);
    }

    res.status(201).json({ data: { product, variants: createdVariants }, message: "Product and variants created successfully" });
  } catch (error) {
    res.status(400).json({ message: "Product not created", error: error.message });
  }
};

const deleteProductController = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await productSchema.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Product not found" });

    await productVariantSchema.deleteMany({ productId: id });
    res.status(200).json({ data: deleted, message: "Product and its variants deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product", error: error.message });
  }
};

const getProductsByVariantColor = async (req, res) => {
  const { colorId } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  if (!mongoose.Types.ObjectId.isValid(colorId)) return res.status(400).json({ message: "Invalid colorId" });

  try {
    const pipeline = [
      {
        $lookup: {
          from: "productvariants",
          let: { productId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$productId", "$$productId"] },
                    { $eq: ["$colorId", new mongoose.Types.ObjectId(colorId)] },
                  ],
                },
              },
            },
            {
              $lookup: {
                from: "productsizes",
                localField: "sizeId",
                foreignField: "_id",
                as: "size",
              },
            },
            { $unwind: { path: "$size", preserveNullAndEmptyArrays: true } },
          ],
          as: "variants",
        },
      },
      { $match: { variants: { $ne: [] } } },
      {
        $lookup: {
          from: "productcategories",
          localField: "categoryId",
          foreignField: "_id",
          as: "category",
        },
      },
      { $unwind: { path: "$category", preserveNullAndEmptyArrays: true } },
      { $sort: { createdAt: -1 } },
      { $skip: skip },
      { $limit: limit },
    ];

    const [products, totalArr] = await Promise.all([
      productSchema.aggregate(pipeline),
      productSchema.aggregate([
        {
          $lookup: {
            from: "productvariants",
            localField: "_id",
            foreignField: "productId",
            as: "variants",
          },
        },
        { $match: { "variants.colorId": new mongoose.Types.ObjectId(colorId) } },
        { $count: "count" },
      ]),
    ]);

    const totalDocs = totalArr[0]?.count || 0;

    res.status(200).json({ data: products, total: Math.ceil(totalDocs / limit), page, limit, message: "Filtered products by variant color" });
  } catch (error) {
    res.status(500).json({ message: "Error fetching filtered products", error: error.message });
  }
};

const updateProductController = async (req, res) => {
  const { id } = req.params;
  const { name, descriptionModel, imageUrl, hoverImgUrl, price, discountPrice, categoryId, variants = [] } = req.body;

  try {
    const product = await productSchema.findById(id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    product.name = name;
    product.descriptionModel = descriptionModel;
    product.imageUrl = imageUrl;
    product.hoverImgUrl = hoverImgUrl;
    product.price = price;
    product.discountPrice = discountPrice;
    product.categoryId = categoryId;
    await product.save();

    await productVariantSchema.deleteMany({ productId: id });

    const createdVariants = [];
    for (const v of variants) {
      const { colorId, sizeId, imageUrl: vImg, hoverImgUrl: vHover, stock } = v;
      if (!colorId || !sizeId || stock == null) continue;

      const variant = await productVariantSchema.create({ productId: id, colorId, sizeId, imageUrl: vImg, hoverImgUrl: vHover, stock });
      createdVariants.push(variant);
    }

    res.status(200).json({ data: { product, variants: createdVariants }, message: "Product and variants updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Product update failed", error: error.message });
  }
};
const getProductByIdController = async (req, res) => {
  const { id } = req.params;

  try {
    const data = await productSchema.aggregate([
      {
        $match: { _id: new mongoose.Types.ObjectId(id) },
      },
      {
        $lookup: {
          from: "productvariants",
          let: { productId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: { $eq: ["$productId", "$$productId"] },
              },
            },
            {
              $lookup: {
                from: "productcolors",
                localField: "colorId",
                foreignField: "_id",
                as: "color",
              },
            },
            { $unwind: { path: "$color", preserveNullAndEmptyArrays: true } },
            {
              $lookup: {
                from: "productsizes",
                localField: "sizeId",
                foreignField: "_id",
                as: "size",
              },
            },
            { $unwind: { path: "$size", preserveNullAndEmptyArrays: true } },
          ],
          as: "variants",
        },
      },
      {
        $lookup: {
          from: "productcategories",
          localField: "categoryId",
          foreignField: "_id",
          as: "category",
        },
      },
      { $unwind: { path: "$category", preserveNullAndEmptyArrays: true } },
    ]);

    if (!data.length) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(data[0]);
  } catch (err) {
    res.status(500).json({ message: "Error getting product", error: err.message });
  }
};

module.exports = {
  getProductController,
  createProductController,
  deleteProductController,
  getProductsByVariantColor,
  updateProductController,
  getProductByIdController,
  getMaxPriceController};
