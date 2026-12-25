const express = require('express');


exports.fileUp = async(req,res)=>{
  
    try{

        const fileLink = req.fileURL;
         console.log('Cloudinary file link' , fileLink)  

      return res.status(200).json({
        message:fileLink
      })

    }catch(error){
          console.log(error);

          return res.status(500).json({
            message:'Internal server error'
          })
    }
}