const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema({
  name: { type: String,  required: [true, "Vehicle model is required"] },
  phone: { type: String, required: true, unique: true },
  email: { type: String },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle" }, // references vehicle
  currentLocation: {
    lat: { type: Number },
    lng: { type: Number }
  },
  status: { type: String, enum: ["available", "busy"], default: "available" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Driver", driverSchema);
