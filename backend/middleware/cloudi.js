const multer = require('multer');

const {v2} = require('../config/cloudinary');
const {upload} = require('../config/upload');
const streamifier = require('streamifier');


exports.multi = upload.single('files');


exports.cloudiMid = async(req,res,next)=>{
      
  const stream = v2.uploader.upload_stream(
    
    {resource_type:'auto'},

    (error,result)=>{
      if(error){
        return next(error)
      }

      req.fileURL = result.secure_url

      next();
    }

  );

  if(!req.file){
    return res.status(400).json({
        message: "No file received"
    });
}

  streamifier.createReadStream(req.file.buffer).pipe(stream);

};