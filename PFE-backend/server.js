const mongoose = require("mongoose");

// Connection function
async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/pfe");
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ Connection error:", error.message);
    process.exit(1);
  }
}

// Schema
const DbTestSchema = new mongoose.Schema({
  name: String,
  age: Number
});

// Model
const DbTest = mongoose.model("DbTest", DbTestSchema);

// Test function
async function testDB() {
  try {
    const user = new DbTest({
      name: "Wajdi Barhoumi",
      age: 27
    });

    await user.save();
    console.log("📦 Data saved:", user);

    const data = await DbTest.find();
    console.log("📄 All data:", data);

  } catch (error) {
    console.error("❌ Test error:", error);
  }
}

    const user = new DbTest({
async function updateWajdi(){
try{
  const test = DbTest.fin
}

}

// Run everything in order
async function run() {
  await connectDB();   // connect FIRST
  await testDB();      // then test
}

run();




function save() {

  fetch(127.0.0.1/pfe/api/save)
}