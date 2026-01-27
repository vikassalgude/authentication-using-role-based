const mongoose=require('mongoose')

const connectDB=async()=>{
    try {
        mongoose.connect(process.env.MONGO_URI);
        console.log("connected db")
    } catch (error) {
        console.log("error connecting db",error)
    }
}

module.exports=connectDB