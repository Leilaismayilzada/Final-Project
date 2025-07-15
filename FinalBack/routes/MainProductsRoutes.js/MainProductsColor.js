const { deleteColorController, createColorController, getColorController } = require("../../controllers/MainProducts/MainProductsColorController");

const router = require("express").Router();


router.get("/colors", getColorController);
router.post("/color/create", createColorController);
router.delete("/color/:id", deleteColorController);

module.exports = router;
