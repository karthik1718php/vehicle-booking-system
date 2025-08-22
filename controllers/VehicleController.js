const Vehicle = require('../models/Vehicle')

exports.createVehicle = async (req, res, next) => {
    try {
        const { vehicleNumber, model, type, capacity } = req.body;

        const vehicle = new Vehicle({
            vehicleNumber,
            model,
            type,
            capacity
        });

        await vehicle.save();
        res.status(201).json({ data: vehicle });
    } catch (err) {
        next(err); // pass to global error handler
    }
};

exports.vehiclesList = async (req, res, next) => {
    try {
        const vehicles = await Vehicle.find();
        res.status(200).json({ data: vehicles });
    } catch (err) {
        next(err); // pass to global error handler
    }
};