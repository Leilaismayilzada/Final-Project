const express = require("express");
const router = express.Router();

const MainProductsCategoryRoutes = require("./MainProductsRoutes/MainProductsCategory");
const MainProductsColorRoutes = require("./MainProductsRoutes/MainProductsColor");
const MainProductsSizesRoutes = require("./MainProductsRoutes/MainProductsSIzes");
const MainProductsRoutes = require("./MainProductsRoutes/MainProductRoutes");
// const AddToCardRoutes =require ('./MainProductsRoutes/Addtocard')
const brandRoutes = require("./Brands/BrandsRouter");
const BlogsRoutes = require("./Blogs/BlogRoutes");
const AuthRoutes = require("./Auth/AuthRouter");
const SearchRoutes = require("./MainProductsRoutes/Search");

router.use("/mainproducts/category", MainProductsCategoryRoutes);
router.use("/mainproducts/colors", MainProductsColorRoutes);
router.use("/mainproducts/sizes", MainProductsSizesRoutes);
router.use("/mainproducts", MainProductsRoutes);
// router.use('/cart', AddToCardRoutes);
router.use("/brands", brandRoutes);
router.use("/blogs", BlogsRoutes);
router.use("/auth", AuthRoutes);
router.use("/search", SearchRoutes);

module.exports = router;
