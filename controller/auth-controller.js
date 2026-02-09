
const User=require('../model/user');
const bcrypt=require('bcryptjs');
const jwt = require('jsonwebtoken');


const registerUser = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        const existingUser = await User.findOne({
            $or: [{ username }, { email }]
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            username,
            email,
            password: hashedPassword,
            role: role || "user"
        });

        return res.status(201).json({
            success: true,
            message: "User registered successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


//login endpoint
const loginUser=async(req,res)=>{
    try {
        const {username,password}=req.body;
        //check if the user is present or not in database
        const user=await User.findOne({username:username});
        if(!user){
            return res.status(400).json({
                success:false,
                message:"user is not present in database"
            })
        }
        console.log(user);
        // checck password matchhing
        const isPasswordmatch=await bcrypt.compare(password,user.password);
        if(!isPasswordmatch){
            return res.status(400).json({
                success:false,
                message:"invalid credentials"
            })
        }
        //create a user token
        const accessToken=jwt.sign({
            userId:user._id ,
            username:user.username,
            role:user.role
        },process.env.JWT_SECRET_KEY,{
            expiresIn:'15m',
        } )
        res.status(200).json({
            message:"Login successfull",
            success:true,
            accessToken
        })

    } catch (error) {
        res.status(500).json({success:false,message:"some error occurred try again"})
    }

}

const changePassword=async(req,res)=>{
    try{
       const userId=req.userInfo.userId;
       const user=await User.findById(userId);
       const{oldPassword,newPassword}=req.body;
       const isPasswordmatch=await bcrypt.compare(oldPassword,user.password);
       if(!isPasswordmatch){
        return res.status(400).json({
            success:false,
            message:"invalid credentials"
        })
       };
       user.password=await bcrypt.hash(newPassword, 10);
       await user.save();
       return res.status(200).json({
            message:"Password changed successfully",
            success:true,
           })

    }catch(error){
        console.log("error",error);
        res.status(500).json({success:false,message:"some error occurred try again"})
    }
}
module.exports={
    loginUser,
    registerUser,
    changePassword
}