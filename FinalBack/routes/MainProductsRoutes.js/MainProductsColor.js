const router = require("express").Router();
const {
  getColorController,
  createColorController,
  deleteColorController,
  updateColorController,
} = require("../../controllers/MainProducts/MainProductsColorController");

router.get("/colors", getColorController);
router.post("/color/create", createColorController);
router.delete("/color/:id", deleteColorController); // ✅ fix delete path
router.put("/color/update/:id", updateColorController); // ✅ matches frontend

module.exports = router;
