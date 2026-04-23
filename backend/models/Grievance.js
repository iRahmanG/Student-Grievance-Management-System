const mongoose = require('mongoose');
const GrievanceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ['Academic', 'Hostel', 'Transport', 'Other'], required: true }, // [cite: 10]
  status: { type: String, enum: ['Pending', 'Resolved'], default: 'Pending' }, // [cite: 10]
  date: { type: Date, default: Date.now },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
});
module.exports = mongoose.model('Grievance', GrievanceSchema);