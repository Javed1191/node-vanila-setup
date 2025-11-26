const express = require('express');
const authController = require('../controllers/admin/auth.controller');
// const authController = require('../controllers/frontend/user.controller');
const auth = require("../middlewares/auth.middleware");
const router = express.Router()


router.post('/login',authController.login);
router.post('/create-user',authController.createUser);
router.get('/me',auth,authController.me);



module.exports = router;