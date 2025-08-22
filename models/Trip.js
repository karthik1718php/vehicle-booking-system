const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  rider: { type: mongoose.Schema.Types.ObjectId, ref: "Rider" },
  driver: { type: mongoose.Schema.Types.ObjectId, ref: "Driver" ,default: null },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle" },
  pickupLocation: { lat: Number, lng: Number },
  dropLocation: { lat: Number, lng: Number },
  distance: Number,      // in km
  amount: Number,        // fare
  status: { type: String, enum: ["booked", "started", "completed"], default: "booked" },
  driverLocation: {
    lat: { type: Number, default: null },
    lng: { type: Number, default: null }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Trip", tripSchema);


