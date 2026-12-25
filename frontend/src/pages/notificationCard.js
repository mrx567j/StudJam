
import React from "react";
import {
  MessageCircle,
  Users,
  AtSign,
  Megaphone,
  Lock
} from "lucide-react";

import "./notificationCard.css";

function NotificationCard({ notification,onRead ,onReject,onAllow}) {

  const icons = {
    message: <MessageCircle />,
    request: <Users />,
    mention: <AtSign />,
    announcement: <Megaphone />,
    private: <Lock />
  };

  return (

    <div
      className={`notification-card ${!notification.marked ? "unread" : ""}`}
      onClick={onRead}
    >

      <div className={`notification-icon ${notification.notiType}`}>
        {icons[notification.notiType]}
      </div>

      <div className="notification-content">

        <div className="notification-text">
          {notification.message}
        </div>

        {/* {notification.description && (
          <p>{notification.description}</p>
        )} */}

      </div>

      <span className="notification-time">
        {notification.time}
      </span>
          {notification.notiType === "request" && (

        <div className="request-actions">

          <button
            className="allow-btn"
            onClick={(e) => {
              e.stopPropagation();
              onAllow(notification);
            }}
          >
            Allow
          </button>

          <button
            className="reject-btn"
            onClick={(e) => {
              e.stopPropagation();
              onReject(notification);
            }}
          >
            Reject
          </button>

        </div>

      )}

      {!notification.marked && (
        <span className="unread-dot"></span>
      )}

    </div>

  );

}

export default NotificationCard;
