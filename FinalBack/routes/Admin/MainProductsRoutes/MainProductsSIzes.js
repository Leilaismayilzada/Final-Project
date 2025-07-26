const {
  //getProductSizeController,
  createProductSizeController,
  updateSizesController,
  deleteSizeController,
} = require("../../../controllers/MainProducts/MainProductsSizesController");

const auth = require("../../../middlewares/authMiddleware");
const role = require("../../../middlewares/roleMiddleware");
const router = require("express").Router();

//router.get("/sizes", getProductSizeController);
router.post("/create", auth, role(["admin"]), createProductSizeController);
router.delete("/:id", auth, role(["admin"]), deleteSizeController);
router.put("/update/:id", auth, role(["admin"]), updateSizesController);

module.exports = router;
