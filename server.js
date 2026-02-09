require("dotenv").config()
const express=require('express');
const connectDB=require('./database/db')
const app=express();
const port=process.env.PORT||3000;
const authRouter=require('./routes/auth-routes')
const homeRouter=require('./routes/home-routes')
const adminRouter=require('./routes/admin-routes')
const uploadImageRoutes=require('./routes/image-routes')

app.use(express.json());
app.use('/api/home',homeRouter);
app.use('/api/auth',authRouter);
app.use('/api/admin',adminRouter)
app.use('/api/image',uploadImageRoutes);

connectDB()
app.listen(port,()=>{
    console.log("server started http://localhost:300")
})