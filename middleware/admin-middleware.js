
const adminMiddleware=(req,res,next)=>{
    if(req.userInfo.role!='admin'){
        return res.status(401).json({
            success:false,
            message:"user have no access to admin page"
        })
    }
    next()
}
module.exports=adminMiddleware;