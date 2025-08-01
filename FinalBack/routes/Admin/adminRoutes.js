const express = require("express");
const router = express.Router();

const MainProductsCategoryRoutes = require("./MainProductsRoutes/MainProductsCategory");
const MainProductsColorRoutes = require("./MainProductsRoutes/MainProductsColor");
const MainProductsSizesRoutes = require("./MainProductsRoutes/MainProductsSIzes");
const MainProductsRoutes = require("./MainProductsRoutes/MainProductRoutes");
// const AddToCardRoutes =require ('./MainProductsRoutes/Addtocard')
const brandRoutes = require("./Brands/BrandsRouter");
const BlogsRoutes = require("./Blogs/BlogRoutes");
const Order = require("./Order/Order.js");

router.use("/mainproducts/category", MainProductsCategoryRoutes);
router.use("/mainproducts/color", MainProductsColorRoutes);
router.use("/mainproducts/size", MainProductsSizesRoutes);
router.use("/mainproducts", MainProductsRoutes);
// router.use('/cart', AddToCardRoutes);
router.use("/brands", brandRoutes);
router.use("/blogs", BlogsRoutes);
router.use("/order", Order);
module.exports = router;
