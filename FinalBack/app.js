const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
require("dotenv").config();
const ConnectDb = require("./Db/ConnectDb");
const routes = require("./routes/index"); // Yeni index.js faylı

const app = express();
const Port = process.env.PORT || 3000;

// Middleware-lər
app.use(cors({ origin: "*" }));
app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Route-lar
app.use("/", routes);

// DB bağlantısı
ConnectDb();

// Server start
app.listen(Port, () => {
  console.log("🚀 Server is running on port " + Port);
});
