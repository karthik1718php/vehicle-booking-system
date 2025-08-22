const express = require('express')
const router = express.Router()
const { createVehicle,vehiclesList } = require('../controllers/VehicleController')
router.post('/create', createVehicle)
router.get('/list', vehiclesList)
module.exports = router