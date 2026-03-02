import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ collapsed, isMobile, onClose }) => {
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: '📊', description: 'Overview & Metrics' },
    { path: '/analytics', label: 'Analytics', icon: '📈', description: 'Deep Insights' },
    { path: '/reports', label: 'Reports', icon: '📋', description: 'Data Reports' },
    { path: '/settings', label: 'Settings', icon: '⚙️', description: 'Configuration' },
  ];

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''} ${isMobile ? 'mobile-overlay' : ''}`}>
      <h2>VirGraph</h2>
      <ul>
        {menuItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
              onClick={() => {
                if (isMobile) {
                  onClose();
                }
              }}
            >
              <span className="icon">{item.icon}</span>
              <span className="label">
                {item.label}
                {!collapsed && (
                  <span className="description">{item.description}</span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
