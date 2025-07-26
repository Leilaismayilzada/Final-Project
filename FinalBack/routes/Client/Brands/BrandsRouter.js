const express = require("express");
const {
  getProductBrandsController,
  // createProductBrandsController,
  // deleteBrandsController,
  // updateBrandsController,
} = require("../../../controllers/Brands/BrandsController");

const router = express.Router();

router.get("/brands", getProductBrandsController);
// router.post("/brands", createProductBrandsController);
// router.put("/brands/:id", updateBrandsController);
// router.delete("/brands/:id", deleteBrandsController);

module.exports = router;
