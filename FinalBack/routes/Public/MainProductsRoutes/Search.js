const {
  searchController,
} = require("../../../controllers/MainProducts/Search");

const router = require("express").Router();

router.get("/", searchController);

module.exports = router;
