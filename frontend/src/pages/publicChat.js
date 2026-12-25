import React, { use, useEffect } from "react";
import {useNavigate, useParams} from 'react-router-dom';
import { useState } from "react";
import socket  from "../helper/socket";
import './publicChat.css';
import { Lock, Hash, Mail } from "lucide-react";




socket.on("connect", () => {
    console.log("SOCKET CONNECTED:", socket.id);
});

socket.on("connect_error", (err) => {
    console.log("SOCKET ERROR:", err.message);
});








function PubChat() {
   const [message , setMessage] = useState("");
   const [room , setRoom] = useState("");
   const [users , setUsers] = useState([]);
   const [online_Users , setOnlineUsers] = useState([]);
   const [prevMessage , setPrevMsg] = useState([]);
   const [countOnline , setCount] = useState(0);
   const [currentUser , setCurrUser] = useState(null);
   const[currUserObjId,setId] = useState(null);

   const[popUp,setPopUp] = useState(false);

   
const [op ,setOp] = useState(false);
const [name , setName] = useState("");
const {serverName} = useParams();
const[channels , setChan] = useState([]);
const[channelAccess,setChannelAccess] = useState("");
const [members ,setMem] = useState([]);
const [c, setC] = useState(() => {
    return localStorage.getItem(`selectedChannel_${serverName}`) || "";
});
const [channelName , setChannelName] = useState("");
const [selectedChannel , setSelectedChannel] = useState(null);

const [files , setfiles] = useState([]);
const [fileLink,setLink] = useState(null);
const [selectedFile,setSelected] = useState(null);

   const navigate = useNavigate();

   useEffect(()=>{
    
      const getCurrUser = async()=>{
        console.log("call me")
        try{
        const l = await fetch("http://localhost:5713/me",{
          credentials:"include"
        });

        

      const data = await l.json();
      localStorage.setItem("jis" , data.avatar);
      localStorage.setItem("jis2" , data.id);
      localStorage.setItem("jis3" , data.branch);
      localStorage.setItem("jis4" , data.section);
      localStorage.setItem("jis5" , data.username);
         console.log('current userdata' , data.objId);
      if(l.ok){
        console.log(data);
        setCurrUser(data);
        setId(data.objId);

        socket.connect();
      }else{
        
        console.log(data.message)
      }
    }catch(error){
      console.log(error);
    }



      }

     getCurrUser();

   },[])

   const currId = localStorage.getItem("jis2");

   useEffect(()=>{
       socket.on("online_Users" , (users)=>{
        console.log(users);
        setOnlineUsers(users);
        setCount(users.length);
        console.log(countOnline)
       });

       return()=>{
        socket.off("online_users");
       }
     
   },[c])

   //useEffect(()=>{
  // const getusers = async()=>{
  //    const data={serverName,c};
  //   try{
  //            const response = await fetch("http://localhost:5713/getUsers",
  //             {
  //               method:'POST',
  //               headers:{'Content-Type' : 'application/json'},
  //               credentials:"include",
  //               body:JSON.stringify(data),
  //             }
  //            );

  //            const data = await response.json();
            
  //            console.log(data.user);
  //            setUsers(data.user);


  //   }catch(error){
  //            console.log(error);
  //   } 
     
  //  }
  //  getusers();
  // },[])

  

    

   useEffect(() => {
    if (!c) {return;}
    // Join the initially selected room
    socket.emit("join_room", c);

   return () => {
    socket.emit("leave_room", c);
  };
  }, [c]);

 

 const sendMessage = async () => {

     const caption = message;
    const selectedFiles = files;

    // Clear both immediately
    setMessage("");
    setfiles([]);

    let uploadedLink = null;

    console.log("BEFORE UPLOAD:", caption);

    if (files.length > 0) {

        const formdata = new FormData();
        formdata.append('files', files[0]);

        try {
            const response = await fetch('http://localhost:5713/upFile', {
                method: 'POST',
                credentials: 'include',
                body: formdata
            });

            const res = await response.json();

            if (response.ok) {
                uploadedLink = {
                    url: res.message,
                    name: files[0].name,
                    size: files[0].size,
                    type: files[0].type
                };
            }

        } catch (error) {
            console.log(error);
            return;
        }
    }

    console.log("AFTER UPLOAD:", caption);

    const data = {
        server_name: serverName,
        roomName: c,
        msg: caption,
        link: uploadedLink
    };

    console.log("FINAL MESSAGE DATA:", data);

    socket.emit("send_message", data);

   
};

  useEffect(()=>{
     const receiveMessage = async()=>{

       const data = {c};
       try{
       const response = await fetch("http://localhost:5713/getMessages",{
          method:'POST',
                 headers:{'Content-Type' : 'application/json'},
                 credentials:"include",
                 body:JSON.stringify(data),
       })
       const res = await response.json();

            console.log("ROOM:", c);
            console.log("FULL RESPONSE:", res);
            console.log("MESSAGES hi:", res.mesgi);

       if(response.ok){
        setPrevMsg(res.mesgi);
       }else{
        console.log(res.message);
       }
      }catch(error){
        console.log(error);
      }
      }

      receiveMessage();
  },[c]
    )


  useEffect(()=>{

     const handleMessage = (data)=>{
setPrevMsg(prev=>[...prev,data]);
     }
     socket.on('receive_message',handleMessage)

        return () => {
        socket.off("receive_message", handleMessage);
    };
  },[])

  


//   const t = localStorage.getItem('Tag');


useEffect(()=>{
const getChannels = async()=>{
    const data = {serverName};

    try{
      const response = await fetch("http://localhost:5713/getChannel",{
                  method:'POST',
                  headers:{'Content-Type' : 'application/json'},
                  credentials:"include",
                  body:JSON.stringify(data),
      });
      
      const res = await response.json();

      if(response.ok){
          console.log('channel detail ',res.ar);
          setChan(res.ar);
      }else{
         console.log(res.message)
      }

    }catch(error){
      console.log(error)
    }
  
}

getChannels();

},[])


const createChannel = async(e)=>{
  e.preventDefault();
        const data = {name,serverName,channelAccess};

    try{
      const response = await fetch("http://localhost:5713/createChannel" ,{
                  method:'POST',
                  headers:{'Content-Type' : 'application/json'},
                  credentials:"include",
                  body:JSON.stringify(data),
      })
      
      const res = await response.json();

      if(response.ok){
          alert("server created")
      }else{
         console.log(res.message)
      }

    }catch(error){
      console.log(error)
    }
}

useEffect(()=>{
 const getMembers = async()=>{
      const data = {serverName};

          try{

            const response = await fetch("http://localhost:5713/serverMembers" , {
                  method:'POST',
                  headers:{'Content-Type' : 'application/json'},
                  credentials:"include",
                  body:JSON.stringify(data),
            })

            const res = await response.json();

            if(response.ok){
                console.log(res.ar);
                setMem(res.ar);
            }else{
              console.log(res.message);
 
            }

          }catch(error){
            console.log(error);
          }
 }

 getMembers();

},[])
       

     
const handleChannelAccess = (chan)=>{

  if(chan.channelAccess === "private"){
       const isAuthorized = chan.authorizedMembers?.some(
          (member) => String(currUserObjId) === String(member)
       )
       console.log('authorized members' , chan.authorizedMembers)
       console.log(currUserObjId );
       console.log(isAuthorized)
       const isCreator =
            String(chan.createdBy?._id) === String(currUserObjId);
          
            console.log(isCreator);

      if(!isCreator && !isAuthorized){
        setSelectedChannel(chan);
        setPopUp(true);
      }
  }

  setC(chan._id);
  setChannelName(chan.name)
}
  
 const sendNotification =async()=>{
        
   const data = {selectedChannel};
              
   socket.emit('join_request',{
             channelId:selectedChannel,
             type:'request',
             serverName
   })
   console.log('req sent')
   setPopUp(false);
 }

 


  
  



  return (
    <div className="chat-app">

      {/* ================= NAVBAR ================= */}
      <header className="navbar">

        

        <div className="brand">
          <span className="brand-logo">🎓</span>
          <span className="brand-name">StudentForum</span>
        </div>

        <div className="nav-links">
          <button className="nav-btn" onClick={()=>{navigate('/2page')}}>
            🏠 <span>Home</span>
          </button>

          <button className="nav-btn active-nav">
            💬 <span>Chat</span>
          </button>
        </div>

       

        <div className="auth-buttons">
          {/* <button className="login-btn">Log In</button>
          <button className="signup-btn">Sign Up</button> */}
           <button
        className="inbox-btn"
        onClick={() => navigate('/Inbox')}
        title="Inbox"
    >
        <Mail size={20} />
    </button>


           <div className="profile-icon" onClick={()=>{navigate(`/Profile/${currId}`)}}>
                 {currentUser?.avatar || "👤"}
            </div>
        </div>
      </header>

 




      {/* ================= MAIN ================= */}
      <div className="chat-layout">

        {/* ================= SIDEBAR ================= */}
        <aside className="sidebar">

         <div className="sidebar-title">
  <span>{serverName}</span>
  <button className="plus-btn" onClick={()=>{setOp(true)}}>+</button>
</div>
   <div className="rooms-list">
 { channels.map((chan)=>(
      
    <button className="room selected-room" key = {chan._id} onClick = {()=>handleChannelAccess(chan)}
    >
      <div className="room-name">
        <span>#</span> {chan.name}
      

       {chan.channelAccess === "private" && (
            <Lock size={14} className="channel-lock" />
        )}
    </div>

      <div className="room-description">
       Created By {chan.createdBy.User_name}
      </div>
    </button>
  
))

}

</div>




          <div className="online-section">

            <div className="online-title">
              ONLINE —{countOnline}
            </div>

            <div className="users-list">
              {online_Users.map((online_Users) => (
                <div className="online-user" key={online_Users.User_name}>

                  <div className="user-avatar" >
                    {online_Users.Avatar}
                    <span className="online-dot"></span>
                  </div>

                  <span className={'username '}>
                    {online_Users.User_name}
                  </span>

                </div>
              ))}
            </div>
            <div className="online-title">
              Server Members-{}
            </div>

            
            <div className="users-list">
               {members.map((x) => (
                <div className="online-user" key={x._id}>

                  <div className="user-avatar" >
                    {x.Avatar}
                    <span className="online-dot"></span>
                  </div>

                  <span className={'username'}>
                    {x.User_name}
                  </span>

                </div>
              ))} 
            </div>

          </div>

        </aside>

             {op && (<div className="overlay" onClick={()=>{setOp(false)}}>

  

    

    

    {/* Form */}

    <form className="server-form" onSubmit={createChannel} onClick={(e)=>{e.stopPropagation()}}>
    

      <input
        
        name='Name'
        placeholder="Name of the channel"
        value={name}
        onChange={(e)=>{setName(e.target.value)}}  
      />

      <select
    className="channel-dropdown"
    value={channelAccess}
    onChange={(e) => setChannelAccess(e.target.value)}
>
    <option value="public">Public</option>
    <option value="private">Private</option>
</select>

      

      

     

      <button
        type="submit"
        className="server-btn"
        
      >
        Create Channel
      </button>

    </form>
    
     


  

  </div>)}


        {/* ================= CHAT AREA ================= */}
        <main className="chat-area"> 

           
{popUp && (
    <div
        className="overlay"
        onClick={() => setPopUp(false)}
    >
        <div
            className="server-form access-popup"
            onClick={(e) => e.stopPropagation()}
        >
            <Lock size={30} />

            <h3>Private Channel</h3>

            <p>
                You don't have permission to access channel
                
            </p>

           <div className="popup-buttons">
             <p>
                Request Admin to join channel
                
            </p>
    <button
        className="server-btn"
        onClick = {sendNotification}
    >
        Yes
    </button>

    <button
        className="server-btn"
        onClick={() => setPopUp(false)}
    >
        No
    </button>
</div>
        </div>
    </div>
)}

          {/* Chat Header */}
          <div className="chat-header">

            <div className="channel-info">
              <span className="hash">#</span>
              <span className="channel-name">{channelName}</span>

              <span className="separator">—</span>

              <span className="channel-description">
                Anything goes
              </span>
            </div>

            <div className="online-count">
              <span className="green-dot"></span>
              {countOnline} online
            </div>

          </div>


          
          <div className="messages-container">

            {prevMessage.map((message, index) => (

              <div className={message.user_id==currId ? `message own-message`: "message" }key={index}>

                <div className="message-avatar"   onClick = {()=>(navigate(`/Profile/${message.user_id}`))}>
                  {message.avatar}
                </div>

                <div className="message-content">

                  <div className="message-meta">
                    <span className={`message-username username-${index}`}>
                      {message.user_name}
                    </span>

                    {/* <span className="message-time">
                      {message.time}
                    </span> */}
                  </div>

                  <div className="message-bubble">
    Caption: {JSON.stringify(message.message)}
</div>

                
{message.link && (
    <div className="shared-file-card" onClick={()=> window.open(`/preview?url=${encodeURIComponent(message.link.url)}&type=${message.link.type}`,
        "_blank")}>

        <div className="shared-file-icon">
            {message.link.type === "application/pdf"
                ? "📕"
                : message.link.type?.startsWith("image/")
                ? "🖼️"
                : "📎"}
        </div>

        <div className="shared-file-info">

            <strong>{message.link.name}</strong>

            <span>
                {message.link.type === "application/pdf"
                    ? "PDF Document"
                    : message.link.type?.startsWith("image/")
                    ? "Image"
                    : "File"}
                {" · "}
                {(message.link.size / (1024 * 1024)).toFixed(2)} MB
            </span>

        </div>

{message.user_id !=currId &&  (
        <a
            href={message.link.url}
            target="_blank"
            rel="noreferrer"
            className="file-download"
            download={message.link.name}
            onClick={(e)=>e.stopPropagation()}
            title="Download file"
        >
            ⬇
        </a>
)
}

    </div>
)}


                  {/* {message.reactions.length > 0 && (
                    <div className="reactions">

                      {message.reactions.map((reaction, reactionIndex) => (
                        <div
                          className="reaction"
                          key={reactionIndex}
                        >
                          <span>{reaction.emoji}</span>
                          <span>{reaction.count}</span>
                        </div>
                      ))}

                    </div>
                  )}  */}

                </div>

              </div>

            ))}

          </div> 


         <div className="message-input-container">

          {/* Selected file preview */}
    {files.length > 0 && (
        <div className="selected-file">

            <div className="selected-file-icon">
                {files[0].type === "application/pdf" ? "📕" :
                 files[0].type.startsWith("image/") ? "🖼️" : "📎"}
            </div>

            <div className="selected-file-info">
                <strong>{files[0].name}</strong>
                <span>
                    {(files[0].size / (1024 * 1024)).toFixed(2)} MB
                </span>
            </div>

            <button
                type="button"
                className="remove-file"
                onClick={() => setfiles([])}
            >
                ✕
            </button>

        </div>
    )}


           {/* Add File Button */}
   <button
    className="add-file-button"
    onClick={() => {
        document.getElementById("fileInput").click();
    }}
    type="button"
>
    +
</button>

<input
    type="file"
    id="fileInput"
    hidden
   
    onChange={(e) => {

        const selectedFiles = Array.from(e.target.files);

        setfiles(prev => [...prev, ...selectedFiles]);

        e.target.value = "";

    }}
/>

    <input
        type="text"
        placeholder="Type your message..."
        className="message-input"
        value={message}
        onChange={(e)=>{setMessage(e.target.value)}}
    />

    <button className="send-button" onClick={sendMessage}>
        ➤
    </button>
</div>
        </main>

      </div>


      {/* Help button */}
      <button className="help-button">?</button>

    </div>

     
        );
    
}

export default PubChat;