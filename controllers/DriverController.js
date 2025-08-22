const Driver = require('../models/Driver')

exports.createDriver = async (req, res, next) => {
 try {
        const { name, phone, email } = req.body;

        const driver = new Driver({
           name, phone, email
      
        });

        await driver.save();
        res.status(201).json({ data: driver });
    } catch (err) {
        next(err); // pass to global error handler
    }
}

exports.driverList = async (req, res, next) => {
    try {
        const driver = await Driver.find();
        res.status(200).json({ data: driver });
    } catch (err) {
        next(err); // pass to global error handler
    }
};