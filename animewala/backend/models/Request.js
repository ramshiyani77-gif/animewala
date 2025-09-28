const mongoose = require('mongoose');
const RequestSchema = new mongoose.Schema({
  name: String,
  email: String,
  animeTitle: String,
  notes: String,
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Request', RequestSchema);
