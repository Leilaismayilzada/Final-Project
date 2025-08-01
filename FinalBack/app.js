const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
require("dotenv").config();
const ConnectDb = require("./Db/ConnectDb");
const routes = require("./routes/index");

const app = express();
const Port = process.env.PORT || 3000;
app.use("/uploads", express.static("uploads"));

app.use(cors({ origin: "*" }));
app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/", routes);

ConnectDb();

app.listen(Port, () => {
  console.log("🚀 Server is running on port " + Port);
});
