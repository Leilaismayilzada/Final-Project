const express = require("express");
const router = express.Router();

// const MainProductsCategoryRoutes = require('./MainProductsRoutes/MainProductsCategory')
// const MainProductsColorRoutes = require('./MainProductsRoutes/MainProductsColor')
// const MainProductsSizesRoutes = require('./MainProductsRoutes/MainProductsSIzes')
// const MainProductsRoutes = require ('./MainProductsRoutes/MainProductRoutes')
const AddToCardRoutes = require("./MainProductsRoutes/Addtocard");
const OrderClient = require("./MainProductsRoutes/Order");

// const brandRoutes = require('./Brands/BrandsRouter');
// const BlogsRoutes = require ('./Blogs/BlogRoutes');

// router.use('/mainproducts/categories', MainProductsCategoryRoutes);
// router.use('/mainproducts/colors', MainProductsColorRoutes);
// router.use('/mainproducts/sizes', MainProductsSizesRoutes);
// router.use('/mainproducts', MainProductsRoutes);
router.use("/cart", AddToCardRoutes);
router.use("/orders", OrderClient);

// router.use('/brands', brandRoutes);
// router.use('/blogs', BlogsRoutes);

module.exports = router;
