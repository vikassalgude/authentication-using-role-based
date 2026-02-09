const Image=require('../model/image');
const {uploadToCloudinary}=require('../helper/cloudinaryHelper');
const cloudinary=require('../config/cloudinary');
const fs=require('fs');
const mongoose=require('mongoose');
const uploadImageController=async(req,res)=>{
  try{
    //check if file is missing
    if(!req.file){
      return res.status(400).json({
        success:false,
        message:"File is missing"
      })
    }
    //upload to cloudinary
    const {url,publicId}=await uploadToCloudinary(req.file.path);
    //store it in mongodb userID,url,publicId
    const newlyUploadedImage=new Image({
      url,
      publicId,
      uploadedBy:req.userInfo.userId
    })
    await newlyUploadedImage.save();
    fs.unlinkSync(req.file.path);
    res.status(200).json({
      success:true,
      message:"Image uploaded successfully",
      image:newlyUploadedImage
    })

  }catch(error){
    console.log(error);
    res.status(500).json({
      success:false,
      message:"Something went wrong in image controller, try again"
    })
  }
}

//get all images
const fetchImagesController=async(req,res)=>{
  try {
    const page=parseInt(req.query.page||1);
    const limit=parseInt(req.query.limit||5);
    const skip=(page-1)*limit;
     
    const sortBy=req.query.sortBy||'createdAt'
    const sortOrder=req.query.sortOrder==='asc'?1:-1;
    const totalImages=await Image.countDocuments();
    const totalPages=Math.ceil(totalImages/limit);
    const sortObj={};
    sortObj[sortBy]=sortOrder;
    const images=await Image.find({}).sort(sortObj).skip(skip).limit(limit);
    if(images){
      return res.status(200).json({
        success:true,
        currentPage:page,
        totalPages:totalPages,
        totalImages:totalImages,
        message:"Done",
        data:images,
      })
    }
  } catch (error) {
    console.log("Error in getAllImages",error);
    res.status(500).json({
      success:false,
      message:"Failed to get all images"
    })
  }
}

const deleteImageController=async(req,res)=>{
  try {
    const imageId=req.params.id;
    const userId=req.userInfo.userId;

    const image = await Image.findById(imageId);
    if (!mongoose.Types.ObjectId.isValid(imageId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid image id",
      });
    }
    if(!image){
      return res.status(404).json({
        success:false,
        message:"Image not found"
      })
    }
    //check if this image is uploaded by current user;
    if(image.uploadedBy.toString()!==userId){
      return res.status(404).json({
        success:false,
        message:"You are not owner of the image"
      })
    }
    //delete from cloudinary
    await cloudinary.uploader.destroy(image.publicId);
    //delete from mongodb
    await Image.findByIdAndDelete(imageId);
    res.status(200).json({
      success:true,
      message:"Image deleted successfully"
    })
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success:false,
      message:"Failed to delete image"
    })
  }
}

module.exports={
  uploadImageController,
  fetchImagesController,
  deleteImageController
};