const { getProductSizeController, createProductSizeController } = require("../../controllers/MainProducts/MainProductsSizesController");

  
  const router = require("express").Router();
  
  router.get("/sizes", getProductSizeController);
  router.post("/size/create", createProductSizeController);
  
  module.exports = router;
  