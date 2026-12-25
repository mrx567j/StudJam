const express = require('express');
const router = express.Router();
const {SignUp ,LogIn} = require('../controller/Auth.js');
const {mid} = require('../middleware/mid.js');
const {message} = require('../controller/Message.js');
const {Users} =require("../controller/getUse.js");
const {authi} = require("../middleware/authi.js");
const {getMe} = require("../controller/getUse.js");
const {getUserProfile} = require("../controller/getUserPr.js");
const {verify , utility , changePassword} = require("../controller/veri.js");
const {sess} = require('../controller/isSession.js');
const {createServer ,sendServerList ,getServerMembers,searchServ ,addMembers} = require('../controller/createServ.js');

const{createChannel,getChannel}=require('../controller/createChannel.js');

//file Upload
const{multi,cloudiMid} = require('../middleware/cloudi.js');
const{ fileUp } = require('../controller/fileUpload.js');

const {notification,getNotification ,addUser ,deleteNotification} = require('../controller/notification.js');





router.get('/isSession' ,sess);


router.post('/SignUp',SignUp);
router.post('/LogIn' , LogIn);

router.get('/PubChat' , mid,);
router.post('/getMessages' , message);
router.post('/getUsers' , Users);
router.get('/me' , authi , getMe);
router.post('/logout'  , (req,res)=>{
     res.clearCookie('token',{ 
                     httpOnly:true, 
                     secure:true,
                     sameSite:"lax",
                  })

    return res.status(200).json({
        message:"User logged out"
    })
})

router.post('/userProf' , getUserProfile);


router.post('/sendOtp' , utility);

router.post('/Verif' , verify);
router.post('/ChangePass' , changePassword);


//for servers
router.post('/createServer' , createServer);
router.get('/serverList' , sendServerList);


//for channels
router.post('/createChannel' ,createChannel);
router.post('/getChannel',getChannel);

//getServerMembers
router.post('/serverMembers' , getServerMembers);

//to search servers
router.post('/searchServer' , searchServ);

//to make people able to join
router.post('/addMember',addMembers);

//fileupload
router.post('/upFile',multi,cloudiMid ,fileUp);


//saving notifications\
router.post('/notifications' , notification);
router.get('/getNotification' , getNotification);

router.put('/addUser' , addUser);
router.delete('/deleteNotification/:id' , deleteNotification);

module.exports = router;



