const express = require("express");
const auth = require("../../../middlewares/authMiddleware");
const role = require("../../../middlewares/roleMiddleware");

const {
  //getProductBrandsController,
  createProductBrandsController,
  deleteBrandsController,
  updateBrandsController,
} = require("../../../controllers/Brands/BrandsController");

const router = express.Router();

//router.get("/brands", getProductBrandsController);
router.post("/", auth, role(["admin"]), createProductBrandsController);
router.put("/:id", auth, role(["admin"]), updateBrandsController);
router.delete("/:id", auth, role(["admin"]), deleteBrandsController);

module.exports = router;
