const router = require('express').Router()
require('dotenv').config();
const userController=require('../controllers/UserController')
// register
router.post("/register",userController.Register );

// Login
router.post("/login",userController.Login );

module.exports = router