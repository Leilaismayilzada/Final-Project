const { getProductController, createProductController,deleteProductController,getProductsByVariantColor } = require("../../controllers/MainProducts/MainProductsControllers");


const router = require("express").Router();

router.get("/", getProductController);
router.post("/create", createProductController);
 router.delete("/:id",deleteProductController);
 router.get("/getByColorId/:colorId", getProductsByVariantColor );


module.exports = router;
