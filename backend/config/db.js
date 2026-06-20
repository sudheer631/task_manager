const mongoose = require("mongoose");

/**
 * Connects to MongoDB using the URI provided in the environment.
 * The process exits if the connection fails, since the API is
 * unusable without a database.
 */
const connectDB = async () => {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/task_manager";

  try {
    await mongoose.connect(uri);
    console.log(`MongoDB connected -> ${uri}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
