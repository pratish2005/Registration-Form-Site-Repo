const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name:     { type: String, required: true, trim: true },
    regNo:    { type: String, required: true, unique: true, trim: true },
    marks:    { type: Number, required: true, min: 0, max: 100 },
    address:  { type: String, required: true, trim: true },
    email:    { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
