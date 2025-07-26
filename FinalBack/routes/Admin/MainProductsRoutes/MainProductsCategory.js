const {
  //   getCategoryContorller,
  createCategory,
  deleteCategoryController,
  updateCategoryController,
} = require("../../../controllers/MainProducts/MainProductsCategoryController");

const router = require("express").Router();
const auth = require("../../../middlewares/authMiddleware");
const role = require("../../../middlewares/roleMiddleware");
// router.get("/category", getCategoryContorller);
router.post("/create", auth, role(["admin"]), createCategory);

router.delete("/:id", auth, role(["admin"]), deleteCategoryController);
router.put("/update/:id", auth, role(["admin"]), updateCategoryController);
module.exports = router;
