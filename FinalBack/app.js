const express = require("express");
const cors = require("cors");
require("dotenv").config();
const bodyParser = require("body-parser");
const ConnectDb = require("./Db/ConnectDb"); 
var cookieParser = require('cookie-parser')

const MainProductsRoutes = require("./routes/MainProductsRoutes.js/MainProductRoutes"); 
const MainProductsSizesRoutes = require("./routes/MainProductsRoutes.js/MainProductsSIzes"); 
const MainProductsCategoryRoutes = require("./routes/MainProductsRoutes.js/MainProductsCategory"); 
const MainProductsColorRoutes = require("./routes/MainProductsRoutes.js/MainProductsColor"); 
const AuthROuter =require("./routes/Auth/AuthRouter")
const blogRoutes = require('./routes/Blogs/BlogRoutes.js');
const BrandRoutes = require('./routes/Brands/BrandsRouter.js');

const app = express();
const Port = 3000;

app.use(
  cors({
    origin: "*",
  })
);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(cookieParser())
app.use("/api/mainproducts",MainProductsSizesRoutes)
app.use("/api/mainproducts",MainProductsCategoryRoutes)
app.use("/api/mainproducts",MainProductsColorRoutes)
app.use("/api/mainproducts",MainProductsRoutes)
app.use("/api/auth",AuthROuter)

app.use("/",blogRoutes)

app.use("/api",BrandRoutes)



ConnectDb();

app.listen(Port, () => {
  console.log("🚀 Server is running on this port - " + Port);
});
