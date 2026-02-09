const express=require('express');
const authMiddleware = require('../middleware/auth-middleware');
const router=express.Router();
const adminMiddleware = require('../middleware/admin-middleware');
const uploadMiddleware=require('../middleware/upload-middleware');
const {uploadImageController,fetchImagesController,deleteImageController}=require('../controller/image-controller');

//upload image
router.post('/upload',authMiddleware,adminMiddleware,uploadMiddleware.single('image'),uploadImageController);

//fetch all images;
router.get('/get',authMiddleware,fetchImagesController);

//delete image
router.delete('/:id',authMiddleware,adminMiddleware,deleteImageController);
module.exports=router;