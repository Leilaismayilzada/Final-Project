const { getCategoryContorller, createCategory, deleteCategoryController, updateCategoryController } = require("../../controllers/MainProducts/MainProductsCategoryController");
const { updateColorController } = require("../../controllers/MainProducts/MainProductsColorController");

const router = require("express").Router();


router.get("/category", getCategoryContorller);
router.post("/category/create", createCategory);

router.delete("/category/:id", deleteCategoryController); // ✅ fix delete path
router.put("/category/update/:id", updateCategoryController); // ✅ matches frontend
module.exports = router;
