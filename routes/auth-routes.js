const express=require('express');
const router=express.Router();
const authMiddleware = require('../middleware/auth-middleware');
const {loginUser,registerUser,changePassword}=require('../controller/auth-controller')

//all routes related to authentication and authorixation
router.post('/login',loginUser);
router.post('/register',registerUser);
router.post('/change-password',authMiddleware,changePassword);
module.exports=router;