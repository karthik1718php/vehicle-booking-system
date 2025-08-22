const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  vehicleNumber: {
    type: String,
    required: [true, "Vehicle number is required"],
    unique: true
  },
  model: {
    type: String,
    required: [true, "Vehicle model is required"]
  },
  type: {
    type: String,
    required: [true, "Vehicle type is required"],
    enum: {
      values: ["Bike", "Auto", "Mini", "Sedan", "SUV"],
      message: "{VALUE} is not a valid vehicle type"
    },
    default: "Mini"
  },
  capacity: {
    type: Number,
    default: 4
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Vehicle", vehicleSchema);
