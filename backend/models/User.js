const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true }, // [cite: 10]
  password: { type: String, required: true } // [cite: 10]
});
module.exports = mongoose.model('User', UserSchema);