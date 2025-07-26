const router = require("express").Router();
const {
  getColorController,
  // createColorController,
  // deleteColorController,
  // updateColorController,
} = require("../../../controllers/MainProducts/MainProductsColorController");

router.get("/colors", getColorController);
// router.post("/color/create", createColorController);
// router.delete("/color/:id", deleteColorController);
// router.put("/color/update/:id", updateColorController);

module.exports = router;
