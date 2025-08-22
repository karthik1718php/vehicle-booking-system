const express = require('express')
const router = express.Router()
const {createDriver,driverList} = require('../controllers/DriverController')
router.post('/create',createDriver)
router.post('/lists',driverList)

module.exports = router