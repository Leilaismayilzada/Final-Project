// Db/ConnectDb.js
const mongoose = require("mongoose");

const ConnectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.log("❌ MongoDB connection failed");
    console.log(error);
    mongoose.disconnect();
  }
};

module.exports = ConnectDb;

