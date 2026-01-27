
const jwt=require('jsonwebtoken')
const authMiddleware=(req,res,next)=>{
    console.log("auth-middleware called");
    const authHeader=req.headers['authorization'];
    console.log(authHeader)
    const token=authHeader&&authHeader.split(' ')[1];
    if(!token){
        return res.status(401).json({
            success:false,
            message:"Access denied. No token provided. Please login to continue"
        })
    }
    // decoding the token
    try {
        const decodeToken=jwt.verify(token, process.env.JWT_SECRET_KEY);
        console.log(decodeToken);
        req.userInfo=decodeToken;
        next();
    } catch (error) {
        console.log("error",error);
        return res.status(500).json({
            success:false,
            message:"Access denied. No token provided. Please login to continue"
        })
    }

   // next();
}

module.exports=authMiddleware;