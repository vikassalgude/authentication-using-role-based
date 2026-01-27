const express=require('express');
const router=express.Router();

const {loginUser,registerUser}=require('../controller/auth-controller')

//all routes related to authentication and authorixation
router.post('/login',loginUser);
router.post('/register',registerUser);

module.exports=router;