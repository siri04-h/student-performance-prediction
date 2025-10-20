// models/Student.js
const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
  quiz_marks: Number,
  attendance: Number,
  study_hours: Number,
  predicted: Number,
  probability: Number,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Student", StudentSchema);
