const mongoose = require("mongoose");

async function connectDB() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing");
    }

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB error name:", error.name);
    console.error("MongoDB error code:", error.code);
    console.error("MongoDB error message:", error.message);
    throw error;
  }
}

module.exports = connectDB;
