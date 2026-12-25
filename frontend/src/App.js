import logo from './logo.svg';
import './App.css';
import LandingPage from './pages/landingPage';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import PubChat from './pages/publicChat';
import Profile from './pages/profilePage';
import VerifOtp from './pages/verifOtp';
import ChangePassword from './pages/changePass';
import Servers from './pages/2Page';
import { useState } from 'react';
import  FilePreview from './pages/filePreview';
import Notifications  from './pages/notifications';
import socket from './helper/socket';
import { useEffect } from 'react';



function App() {
   const[tag,setTag] = useState(false);

   useEffect(()=>{ 
     socket.on("new_notification" ,async (data)=>{
               console.log("received notification",data);
              
               try{
                 const response = await fetch('http://localhost:5713/notifications',{ 
                                  method:'POST',
                                  headers:{'Content-Type' : 'application/json'},
                                  credentials:'include',
                                  body:JSON.stringify(data)
                 })
                  
                 const res = await response.json();

                 if(response.ok){
                  console.log(res)
                 }


               }catch(error){
                  console.log(error);
               } 
     })

     return ()=>{
      socket.off("new_notification");
     }


 },[])


  return (
    <Routes>
      <Route path="/" element={<LandingPage tag={tag} setTag={setTag}/>}/>
      <Route path="/PubChat/:serverName" element={<PubChat/>}></Route>  //It takes use to that server rooms
      <Route path="/Profile/:id"  element={<Profile tag={tag} setTag={setTag}/>}/>
      <Route path="/Recovery" element={<VerifOtp/>}/>
      <Route path="/Changepass" element={<ChangePassword/>}/>
      <Route path="/2page" element = {<Servers/>}/>
      <Route path='/preview' element={<FilePreview/>}/>
      <Route path='/Inbox' element={<Notifications/>}/>
    </Routes> 
  );
}

export default App;
