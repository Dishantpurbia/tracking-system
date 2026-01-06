const express = require(`express`);

const { UserController } = require(`../controllers`);
const { authhandler } = require(`../middleware`);

const router = express.Router();

// (api/user)
router.post(`/`,UserController.createuser);

router.get(`/profile`,authhandler.authmiddleware,(req,res) => {
    return res.status(200)
    .json({
        success: true,
        message: ` data fetched successfuly`,
        data: req.user
    })
});

router.get(`/`,UserController.getalluser);

// dynamic routes

router.get(`/:name`,UserController.getone);

router.delete(`/:id`,UserController.deleteduser);

router.patch(`/:id`,UserController.updateuser);

module.exports = router;
