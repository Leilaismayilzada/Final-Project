const { getProductController, createProductController } = require("../../controllers/MainProducts/MainProductsControllers");


const router = require("express").Router();

router.get("/", getProductController);
router.post("/create", createProductController);

module.exports = router;
