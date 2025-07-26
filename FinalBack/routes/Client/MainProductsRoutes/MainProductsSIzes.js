const {
  getProductSizeController,
  // createProductSizeController,
  // updateSizesController,
  // deleteSizeController,
} = require("../../../controllers/MainProducts/MainProductsSizesController");

const router = require("express").Router();

router.get("/sizes", getProductSizeController);
//   router.post("/size/create", createProductSizeController);
//   router.delete("/size/:id", deleteSizeController);
// router.put("/size/update/:id", updateSizesController);

module.exports = router;
