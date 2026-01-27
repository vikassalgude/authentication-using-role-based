const express=require('express')
const router=express.Router();
const authMiddleware=require('../middleware/auth-middleware')
router.get('/welcome',authMiddleware,(req,res)=>{
    const {username,userId,role}=req.userInfo;
    console.log(username,userId,role)
     res.status(200).json({
        message:"Welcome to home page",
        _userId:userId,
        username:username,
        role:role
     })
})

module.exports=router