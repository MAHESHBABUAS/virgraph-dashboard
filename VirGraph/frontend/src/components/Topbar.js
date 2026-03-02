import React, { useState, useEffect, useRef } from 'react';

const Topbar = ({ toggleSidebar }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [notifications, setNotifications] = useState(3); // Mock notification count
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleTheme = (e) => {
    e.preventDefault();
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  const mockNotifications = [
    { id: 1, message: 'New data update available', time: '2 min ago', type: 'info' },
    { id: 2, message: 'System maintenance scheduled', time: '1 hour ago', type: 'warning' },
    { id: 3, message: 'Report generated successfully', time: '3 hours ago', type: 'success' },
  ];

  return (
    <div className="topbar">
      <button onClick={toggleSidebar} className="sidebar-toggle" title="Toggle Sidebar">
        ☰
      </button>
      <h1>VirGraph</h1>
      <div className="topbar-right">
        <button onClick={toggleTheme} className="theme-toggle" title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}>
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <div className="notification-container" ref={notificationRef}>
          <div className="notification-bell" onClick={toggleNotifications} title="Notifications">
            🔔
            {notifications > 0 && <span className="notification-badge">{notifications}</span>}
          </div>
          {showNotifications && (
            <div className="notification-dropdown">
              <div className="notification-header">
                <h4>Notifications</h4>
                <span className="notification-count">{notifications}</span>
              </div>
              <div className="notification-list">
                {mockNotifications.map(notification => (
                  <div key={notification.id} className={`notification-item ${notification.type}`}>
                    <div className="notification-content">
                      <p>{notification.message}</p>
                      <span className="notification-time">{notification.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="user-profile">
          <div className="user-avatar">👤</div>
          <span>Welcome, User</span>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
