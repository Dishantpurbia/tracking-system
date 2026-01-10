const express = require(`express`);
const router = express.Router();

const { VehicleController } = require(`../controllers`);
const {  authhandler } = require(`../middleware`);

router.post(`/`
    ,authhandler.authmiddleware
    ,VehicleController.createVehicle);

router.get(`/`,VehicleController.getallvehicle);

// Dymanic routes

router.get(`/:id`,VehicleController.getonevehicle);

router.patch(`/:id`,VehicleController.updatevehicle);

router.delete(`/:id`,VehicleController.destroyvehicle);

module.exports = router;