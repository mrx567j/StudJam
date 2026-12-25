const express = require('express');
const {noti} = require('../models/Notifications')
const {Use} = require('../models/User');
const bcrypt = require('bcrypt');
const  jwt= require('jsonwebtoken');
const { channel } = require('../models/Channel');
require('dotenv').config();


exports.notification = async(req , res)=>{
    console.log(req.body);
     const {requesterId, creatorId,message,notiType,chanId} = req.body;
     try{
        const receivId = await Use.findOne({email:creatorId});
        const sendeId = await Use.findOne({email:requesterId});

        if(!receivId||!sendeId){
            return res.status(404).json({
                message:'resource not found'
            })
        }        

        const notD = await noti.create({
                         sender:sendeId,
                         receiver:receivId,
                         message:message,
                         notiType:notiType,
                         chanId:chanId

        })
        console.log('saved notifications',notD)

    return res.status(200).json({
        message:'notification saved successfully'
    })



     }catch(error){
        return res.status(500).json({
            message:"Internal Server error"
        })
     }
}

exports.getNotification = async(req,res)=>{
   const token = req.cookies?.token;

     try{
       
     
     
      const decoded = jwt.verify(
                 token,
                 process.env.JWT_SECRET
             );

        const userId = await Use.findOne({email:decoded.email});
        const notifications = await noti.find({receiver:userId._id}).sort({createdAt:-1});
        
        if(!userId || !notifications){
            return res.status(404).json({
                message:'no messages found'
            })
        }
      


        return res.status(200).json({
             notifications
        })
        
        

     }catch(error){
        console.log(error);

        return res.status(500).json({
            message:'Internal Server error'
        })
     }
    
}

exports.addUser = async(req,res) =>{
     const {channelId , requesterId} = req.body;


    try{

        const cha = await channel.findById(channelId);

        const isExist = cha.authorizedMembers.some(id =>id.toString() === requesterId.toString());

        if(isExist){
            return res.status(404).json({
                message:'User already exists in channel'
            })
        }

        const chanel = await channel.findByIdAndUpdate(channelId, {$push:{authorizedMembers:requesterId}} , {new:true});

        console.log('Updated chanel document' , chanel);
       


        return res.status(200).json({
                 message:'user successfully added'
        })
        

    }catch(error){
         console.log(error);
              return res.status(500).json({
                  message:'Internal server error'
              })
    }

}

exports.deleteNotification = async(req,res)=>{

    const notiId =req.params.id;

    try{ 
        const deleted = await noti.findByIdAndDelete(notiId);

        if(!deleted){
            return res.status(404).json({
                message:'notification not found'
            })
        }

        return res.status(200).json({
            message:'notification deleted'
        })

    }catch(error){
        console.log(error);
           return res.status(500).json({
            message:'Internal server error'
           })
    }

}