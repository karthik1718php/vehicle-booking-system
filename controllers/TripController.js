const Trip = require('../models/Trip')

exports.revenueByDriver = async (req, res, next) => {
    try {
        const trips = await Trip.aggregate([

            {
                $group: {
                    _id: "$driver",
                    totalCalc: { $sum: "$distance" },
                    amount: { $sum: "$amount" },
                    totalTrip: { $sum: 1 }
                }
            },

            // {
            //     $match: {
            //         totalTrip: { $gt: 1 }
            //     }
            // },

        ]);
        res.status(200).json({ data: trips });
    } catch (err) {
        next(err); // pass to global error handler
    }
};

exports.peakBookingTimes = async (req, res, next) => {
    try {
        const trips = await Trip.find();
        res.status(200).json({ data: trips });
    } catch (err) {
        next(err); // pass to global error handler
    }
};

exports.mostPopularRoutes = async (req, res, next) => {
    try {
        const trips = await Trip.find();
        res.status(200).json({ data: trips });
    } catch (err) {
        next(err); // pass to global error handler
    }
};

