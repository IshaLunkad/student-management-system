const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    studentId: Number,
  name: String,
  place: String,
  phone: String,
  gender: String
});

module.exports = mongoose.model("Student", studentSchema);