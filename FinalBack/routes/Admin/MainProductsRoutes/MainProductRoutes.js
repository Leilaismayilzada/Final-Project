const router = require("express").Router();
const auth = require("../../../middlewares/authMiddleware");
const role = require("../../../middlewares/roleMiddleware");
const {
  // getProductController,
  createProductController,
  updateProductController,
  deleteProductController,
  //getProductsByVariantColor,
  //getProductByIdController,
  //getMaxPriceController,
} = require("../../../controllers/MainProducts/MainProductsControllers");

//router.get("/", getProductController);
//router.get("/getByColorId/:colorId", getProductsByVariantColor);
router.post("/create", createProductController);
router.put("/products/:id", updateProductController);
router.delete("/:id", deleteProductController);
//router.get("/:id", getProductByIdController);
//router.get("/max-price", getMaxPriceController);

module.exports = router;
