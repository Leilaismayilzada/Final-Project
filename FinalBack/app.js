const express = require("express");
const cors = require("cors");
require("dotenv").config();
const bodyParser = require("body-parser");
const ConnectDb = require("./Db/ConnectDb"); // düzgün import
const MainProductsRoutes = require("./routes/MainProductsRoutes.js/MainProductRoutes"); // düzgün import
const MainProductsSizesRoutes = require("./routes/MainProductsRoutes.js/MainProductsSIzes"); // düzgün import
const MainProductsCategoryRoutes = require("./routes/MainProductsRoutes.js/MainProductsCategory"); // düzgün import
const MainProductsColorRoutes = require("./routes/MainProductsRoutes.js/MainProductsColor"); // düzgün import

const app = express();
const Port = 3000;

app.use(
  cors({
    origin: "*",
  })
);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use("/api/mainproducts",MainProductsSizesRoutes)
app.use("/api/mainproducts",MainProductsCategoryRoutes)
app.use("/api/mainproducts",MainProductsColorRoutes)
app.use("/api/mainproducts",MainProductsRoutes)


ConnectDb();

app.listen(Port, () => {
  console.log("🚀 Server is running on this port - " + Port);
});
