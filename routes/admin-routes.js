const express=require('express');
const authMiddleware = require('../middleware/auth-middleware');
const router=express.Router();
const adminMiddleware = require('../middleware/admin-middleware');

router.get('/welcome',authMiddleware,adminMiddleware,(req,res)=>{
    res.json({
        message:"welcome to admin page"
    });
})

module.exports=router;