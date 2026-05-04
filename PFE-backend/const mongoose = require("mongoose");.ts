const mongoose = require("mongoose");
const DbTestSchema = new mongoose.Schema({
  name: String,
  age: Number
});

// Create Model
const DbTest = mongoose.model("DbTest", DbTestSchema);

// Insert test data
async function testDB() {
  try {
    const user = new DbTest({
      name: "Iheb",
      age: 22
    });

    await user.save();
    console.log("📦 Data saved:", user);

    // Fetch data
    const data = await DbTest.find();
    console.log("📄 All data:", data);

  } catch (error) {
    console.error("❌ Test error:", error);
  }
}

// Run test
testDB();

export.model(testDB());