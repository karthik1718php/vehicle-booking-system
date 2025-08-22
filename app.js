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
app.use('/vehicles', vehicles)
app.use('/drivers', drivers)
app.use('/trips', trips)

app.use(commonValidation)
const Trip = require('./models/Trip')

let activeTrip = null;

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Rider books trip
  socket.on("trip:book", async (data) => {
    // Store lat/lng only, addresses will be handled on client side
    activeTrip = {
      rider: "650200010000000000000002",
      vehicle: "650000010000000000000002",
      status: 'booked',
      pickupLocation: { lat: 11.0133248, lng: 76.9785856 },
      dropLocation: { lat: 11.016731702114622, lng: 76.96875572204591 },
      driverLocation: null
    };
    const saveTrip = new Trip(activeTrip)
    await saveTrip.save()
    activeTrip = saveTrip; // keep memory in sync

    io.emit("trip:update", activeTrip);
    console.log("Trip booked:", activeTrip);
    console.log("driverLocation:", activeTrip.driverLocation);

  });

  // Driver accepts trip
  socket.on("trip:accept", async () => {
    if (!activeTrip?._id) return;

    const updatedTrip = await Trip.findByIdAndUpdate(
      activeTrip._id,
      { status: "accepted" },
      { new: true }
    );

    activeTrip = updatedTrip; // keep memory in sync
    io.emit("trip:update", activeTrip);
    console.log("Trip accepted:", activeTrip);
    console.log("driverLocation:", activeTrip.driverLocation);
  });

  // Driver starts trip
  socket.on("trip:start", async () => {
    if (!activeTrip?._id) return;

    const updatedTrip = await Trip.findByIdAndUpdate(
      activeTrip._id,
      { status: "started" },
      { new: true }
    );

    activeTrip = updatedTrip; // keep memory in sync
    io.emit("trip:update", activeTrip);
    console.log("Trip started:", activeTrip);
    console.log("driverLocation:", activeTrip.driverLocation);

  });

  // Driver completes trip
  socket.on("trip:complete", async () => {


    if (!activeTrip?._id) return;

    const updatedTrip = await Trip.findByIdAndUpdate(
      activeTrip._id,
      { status: "completed",amount: 125, distance: 2.5 },
      { new: true }
    );

    activeTrip = updatedTrip; // keep memory in sync
    io.emit("trip:update", activeTrip);
    console.log("Trip completed:", activeTrip);
    console.log("driverLocation:", activeTrip.driverLocation);

    activeTrip = null; // reset after completion

  });

  // Driver sends live location
  socket.on("driver:location", async (location, driverId) => {

    if (!activeTrip?._id) return;

    const updatedTrip = await Trip.findByIdAndUpdate(
      activeTrip._id,
      { driver: driverId, driverLocation: location },
      { new: true }
    );

    activeTrip = updatedTrip; // keep memory in sync
    io.emit("trip:update", activeTrip);
    console.log("activeTrip trip:update:", activeTrip);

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

  })
  .catch((err) => {
    console.log("database not connected");
  })

server.listen(4000, () => {
  console.log("🚖 Server running at http://localhost:4000");
});