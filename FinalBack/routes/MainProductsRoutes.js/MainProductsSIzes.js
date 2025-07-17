const { getProductSizeController, createProductSizeController, updateSizesController, deleteSizeController } = require("../../controllers/MainProducts/MainProductsSizesController");

  
  const router = require("express").Router();
  
  router.get("/sizes", getProductSizeController);
  router.post("/size/create", createProductSizeController);
  router.delete("/size/:id", deleteSizeController); // ✅ fix delete path
router.put("/size/update/:id", updateSizesController); // ✅ matches frontend

  module.exports = router;
  