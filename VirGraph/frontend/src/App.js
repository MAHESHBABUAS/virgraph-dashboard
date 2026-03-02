import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Analytics from './components/Analytics';
import Reports from './components/Reports';
import Settings from './components/Settings';
import Topbar from './components/Topbar';
import Sidebar from './components/Sidebar';
import './App.css';

export default function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(localStorage.getItem('sidebarCollapsed') === 'true');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    const newCollapsed = !sidebarCollapsed;
    setSidebarCollapsed(newCollapsed);
    localStorage.setItem('sidebarCollapsed', newCollapsed);
  };

  const closeSidebar = () => {
    if (isMobile) {
      setSidebarCollapsed(true);
    }
  };

  return (
    <Router>
      <div className="vg-app-root" style={{minHeight: '100vh', display: 'flex', background: '#f3f4f6'}}>
        <Sidebar collapsed={sidebarCollapsed} isMobile={isMobile} onClose={closeSidebar} />
        <div className={`vg-main ${sidebarCollapsed ? 'collapsed' : ''}`} style={{flex: 1, transition: 'margin-left .3s ease'}}>
          <Topbar toggleSidebar={toggleSidebar} />
          <div style={{padding: 16}}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
              {/* fallback */}
              <Route path="*" element={<Dashboard />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}
