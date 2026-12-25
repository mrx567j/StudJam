const mongoose = require('mongoose');


const notificationSchema = new mongoose.Schema({
     sender:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Student"
     },
     receiver:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Student"
     },
     message:{
        type:String
     },
     marked:{
        type:Boolean,
        default:false
     },
     notiType:{
      type:String,
      enum:['request','text'],
      
     },
     chanId:{
       type:mongoose.Schema.Types.ObjectId,
       ref:'Channel'
     }
})










const noti = mongoose.model('Notification',notificationSchema);

module.exports = {noti};