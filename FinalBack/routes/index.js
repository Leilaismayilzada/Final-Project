const express = require("express");
const router = express.Router();

const adminRoutes = require("./Admin/adminRoutes");
const clientRoutes = require("./Client/clientRoutes");
const publicRoutes = require("./Public/publicRoutes");

router.use("/admin", adminRoutes); // yalnız adminlər
router.use("/", clientRoutes); // yalnız login olmuş istifadəçilər
router.use("/api", publicRoutes); // login tələb olunmayan endpointlər

module.exports = router;
