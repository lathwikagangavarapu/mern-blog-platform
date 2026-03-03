const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  // New fields
  lastLogin: { type: Date },      // To store the timestamp of the last login
  loginCount: { type: Number, default: 0 }   // To count how many times the user has logged in
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
