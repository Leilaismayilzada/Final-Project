const router = require("express").Router();
const {
  getProductController,
  // createProductController,
  //updateProductController, bunu da at
  // deleteProductController,
  getProductsByVariantColor,
  getProductByIdController,
  // getMaxPriceController,
} = require("../../../controllers/MainProducts/MainProductsControllers");

router.get("/", getProductController);
router.get("/getByColorId/:colorId", getProductsByVariantColor);
//router.post("/create", createProductController);
//router.put("/products/:id", updateProductController);  bunu meselen commente atdinsa
// router.delete("/:id", deleteProductController);
router.get("/:id", getProductByIdController);
// router.get("/max-price", getMaxPriceController);

module.exports = router;
