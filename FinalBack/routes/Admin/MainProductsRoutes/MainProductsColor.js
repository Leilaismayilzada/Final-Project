const router = require("express").Router();
const {
  //getColorController,
  createColorController,
  deleteColorController,
  updateColorController,
} = require("../../../controllers/MainProducts/MainProductsColorController");
const auth = require("../../../middlewares/authMiddleware");
const role = require("../../../middlewares/roleMiddleware");
//router.get("/colors", getColorController);
router.post("/create", auth, role(["admin"]), createColorController);
router.delete("/:id", auth, role(["admin"]), deleteColorController);
router.put("/update/:id", auth, role(["admin"]), updateColorController);

module.exports = router;
