import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { FaBell, FaUserCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { getMyNotifications } from '../services/notificationService';

const CustomNavbar = () => {
  const { user, isAuthenticated } = useContext(AuthContext);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (isAuthenticated) {
      fetchNotifications();
    }
  }, [isAuthenticated]);

  const fetchNotifications = async () => {
    try {
      const res = await getMyNotifications();
      if (res.success && res.data) {
        const unread = res.data.filter(n => !n.isRead).length;
        setUnreadCount(unread);
      }
    } catch (error) {
      console.error("Failed to fetch notifications");
    }
  };

  if (!isAuthenticated) return null;

  return (
    <div className="topbar">
      <div className="topbar-left">
        <h5 className="page-title">Dashboard</h5>
      </div>

      <div className="topbar-right">
        <Link to="/notifications" className="notification-icon">
          <FaBell size={18} />
          {unreadCount > 0 && (
            <span className="notification-badge">
              {unreadCount}
            </span>
          )}
        </Link>

        <div className="user-info">
          <FaUserCircle size={22} />
          <span>{user}</span>
        </div>
      </div>
    </div>
  );
};

export default CustomNavbar;