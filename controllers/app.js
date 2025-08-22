// server.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server);
const mongoose = require('mongoose');

const vehicles = require("./routes/vehicles")
const drivers = require('./routes/drivers')
const trips = require('./routes/trips')
const commonValidation = require('./validations/common_validation')

app.use(express.static("public")); // serve rider.html & driver.html
app.use(express.json())
app.use('/vehicles',vehicles)
app.use('/drivers',drivers)
app.use('/drivers',trips)

app.use(commonValidation)



let activeTrip = null;

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Rider books trip
  socket.on("trip:book", (data) => {
    // Store lat/lng only, addresses will be handled on client side
    activeTrip = {
      id: Date.now(),
      status: "booked",
      pickupLocation: data.pickupLocation,
      dropLocation: data.dropLocation,
      pickupName: data.pickupName || null,
      dropName: data.dropName || null,
      driverLocation: null,
    };

    io.emit("trip:update", activeTrip);
    console.log("Trip booked:", activeTrip);
  });

  // Driver accepts trip
  socket.on("trip:accept", () => {
    if (activeTrip) {
      activeTrip.status = "accepted";
      io.emit("trip:update", activeTrip);
      console.log("Trip accepted:", activeTrip);
    }
  });

  // Driver starts trip
  socket.on("trip:start", () => {
    if (activeTrip) {
      activeTrip.status = "started";
      io.emit("trip:update", activeTrip);
      console.log("Trip started:", activeTrip);
    }
  });

  // Driver completes trip
  socket.on("trip:complete", () => {
    if (activeTrip) {
      activeTrip.status = "completed";
      io.emit("trip:update", activeTrip);
      console.log("Trip completed:", activeTrip);
      activeTrip = null; // reset after completion
    }
  });

  // Driver sends live location
  socket.on("driver:location", (location) => {
    if (activeTrip) {
      activeTrip.driverLocation = location;
      io.emit("trip:update", activeTrip);
    }
  });

  // Send existing trip to new clients
  if (activeTrip) socket.emit("trip:update", activeTrip);

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });



});


mongoose.connect('mongodb://localhost:27017/vehiclesystem')
  .then(() => {
    console.log("database connected");
    app.listen(3000, () => {
      console.log("🚖 Server running at http://localhost:3000");
    });
  })
  .catch((err) => {
    console.log("database not connected");
  })

