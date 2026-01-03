const express = require(`express`);

const { UserController } = require(`../controllers`);

const router = express.Router();

// (api/user)
router.post(`/`,UserController.createuser);

router.get(`/`,UserController.getalluser);

router.get(`/:name`,UserController.getone);

router.delete(`/:id`,UserController.deleteduser);

router.patch(`/:id`,UserController.updateuser);

module.exports = router;
