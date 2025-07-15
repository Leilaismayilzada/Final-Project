const { getCategoryContorller, createCategory } = require("../../controllers/MainProducts/MainProductsCategoryController");

const router = require("express").Router();


router.get("/category", getCategoryContorller);
router.post("/category/create", createCategory);

module.exports = router;
