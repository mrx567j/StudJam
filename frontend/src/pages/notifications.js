
import React, { useEffect, useState } from "react";
import { Bell, Check } from "lucide-react";


import NotificationCard from "./notificationCard";

import "./notification.css";

function Notifications() {

  const [notifications, setNotifications] = useState([

    {
      id: 1,
      type: "message",
      text: <><b>Shivam</b> sent you a new message</>,
      description: '"Hey, how are you?"',
      time: "2m ago",
      read: false
    },

    {
      id: 2,
      type: "request",
      text: <><b>Ananya</b> requested access to <strong># Placement Talk</strong></>,
      time: "12m ago",
      read: false
    },

    {
      id: 3,
      type: "mention",
      text: <><b>Rohan</b> mentioned you in <strong># General</strong></>,
      description: "Check this out!",
      time: "1h ago",
      read: false
    },

    {
      id: 4,
      type: "announcement",
      text: <><b>New announcement:</b> "Summer Placements Update"</>,
      description: "Stay tuned for more details.",
      time: "2h ago",
      read: true
    },

    {
      id: 5,
      type: "message",
      text: <><b>Priya</b> sent you a new message</>,
      description: '"Can you help me with this?"',
      time: "3h ago",
      read: true
    },

    {
      id: 6,
      type: "private",
      text: <><b>Devansh</b> requested access to <strong># cse-doubts</strong></>,
      time: "4h ago",
      read: false
    }

  ]);

  // Mark individual notification as read

  const markRead = (id) => {

    setNotifications(prev =>
      prev.map(notification =>
        notification._id === id
          ? { ...notification, marked: true }
          : notification
      )
    );

  };

  // Mark all notifications as read

  const markAllRead = () => {

    setNotifications(prev =>
      prev.map(notification => ({
        ...notification,
        marked: true
      }))
    );

  };

  useEffect(()=>{
     const getNotify = async()=>{
         try{
           const response = await fetch('http://localhost:5713/getNotification',{
                              credentials:'include'
           });
           
           const res = await response.json();

           if(response.ok){
                 setNotifications(res.notifications);
                 console.log(res.notifications);
           }else{
            console.log(res.message);
           }

         }catch(error){
          console.log(error);
       
         }
     }

     getNotify();
  },[notifications])


 const allow = async (notification)=>{
         const channelId = notification.chanId; //channel object id
         const requesterId = notification.sender; 

         const data = {channelId , requesterId}; 

         try{
           const response = await fetch('http://localhost:5713/addUser',{
                                method:'PUT',
                                  headers:{'Content-Type' : 'application/json'},
                                  credentials:'include',
                                  body:JSON.stringify(data)
           })

           const res = await response.json();

           if(response.ok){
            alert('user granted permission');
            reject(notification);
           }else{
            console.log(res.message);
            reject(notification);
           }


         }catch(error){
              console.log(error)
         }
 }

 const reject = async (notification)=>{

  const id = notification._id;
         
  try{
      const response = await fetch(
            `http://localhost:5713/deleteNotification/${id}`,
            {
                method: 'DELETE',
                credentials: 'include'
            }
        );
      
      if(response.ok){
         console.log('done bro')
      }
  }catch(error){
     console.log(error);
  }
 }


  return (

    <div className="inbox-page">

    

      <div className="notifications-container">

        <div className="notifications-heading">

          <div className="heading-left">

            <Bell className="heading-bell" size={48} />

            <div>
              <h1>Notifications</h1>
              <p>Stay updated with the latest activity on StudentForum.</p>
            </div>

          </div>

          <button
            className="mark-all-btn"
            onClick={markAllRead}
          >
            <Check size={20} />
            Mark all as read
          </button>

        </div>

        <div className="notifications-list">

          {notifications.map(notification => (

            <NotificationCard
              key={notification._id}
              notification={notification}
              onRead={() => markRead(notification._id)}
              onAllow={allow}
              onReject={reject}

            />

          ))}

          {notifications.length === 0 && (
            <p className="no-notifications">
              No notifications yet.
            </p>
          )}

        </div>

      </div>

    </div>

  );

}

export default Notifications;
