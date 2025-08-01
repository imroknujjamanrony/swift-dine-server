const mongoose = require("mongoose");
const connectDb = async () => {
  try {
    console.log("trying to connect db");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("db connected successfully");
  } catch (error) {
    console.log("error", error);
  }
};
module.exports = connectDb;
