const mongoose = require('mongoose');

const riderSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String },
  email: { type: String },
  currentLocation: { lat: Number, lng: Number },
  createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model("Rider", riderSchema);
