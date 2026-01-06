const express = require(`express`);

const UserRouter = require(`./User-route`);
const AuthRouter = require(`./Auth-route`);

const router = express.Router();

router.use(`/user`,UserRouter);
router.use(`/auth`,AuthRouter);


module.exports = router;