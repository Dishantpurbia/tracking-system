const express = require(`express`);

const UserRouter = require(`./User-route`);
const AuthRouter = require(`./Auth-route`);
const VehicleRouter = require(`./Vehicle-route`);

const router = express.Router();

router.use(`/user`,UserRouter);
router.use(`/auth`,AuthRouter);
router.use(`/vehicle`,VehicleRouter);


module.exports = router;