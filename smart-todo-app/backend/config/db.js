// This file only has one job -> connect our app to MongoDB

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("Error while connecting to MongoDB:", error.message);
    // if db is not connected, no point running the server, so stop it
    process.exit(1);
  }
};

module.exports = connectDB;
