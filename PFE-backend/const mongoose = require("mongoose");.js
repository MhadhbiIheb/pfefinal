const mongoose = require("mongoose");

// Connection function
async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/pfe", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ MongoDB connected successfully");

  } catch (error) {
    console.error("❌ Connection error:", error.message);
    process.exit(1);
  }
}
// Run connection
connectDB();