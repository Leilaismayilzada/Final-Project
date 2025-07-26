const {
  getCategoryContorller,
} = require("../../../controllers/MainProducts/MainProductsCategoryController");

const router = require("express").Router();

router.get("/", getCategoryContorller);
// router.post("/category/create", createCategory);

// router.delete("/category/:id", deleteCategoryController);
// router.put("/category/update/:id", updateCategoryController);
module.exports = router;
