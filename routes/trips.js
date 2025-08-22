const express = require('express')
const router = express.Router()
const {revenueByDriver,peakBookingTimes,mostPopularRoutes} = require('../controllers/TripController')
router.get('/revenue-by-driver',revenueByDriver)
router.get('/peak-booking-times',peakBookingTimes)
router.get('/most-popular-routes',mostPopularRoutes)
module.exports = router