import React from 'react';

const Settings = () => {
  return (
    <div className="settings-page">
      <h1>Settings</h1>
      <p>Settings page placeholder. Configure dashboard preferences here.</p>
      <div className="settings-options">
        <div className="setting-item">
          <label>Theme:</label>
          <select>
            <option>Light</option>
            <option>Dark</option>
          </select>
        </div>
        <div className="setting-item">
          <label>Language:</label>
          <select>
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>
        <div className="setting-item">
          <label>Notifications:</label>
          <input type="checkbox" />
        </div>
      </div>
    </div>
  );
};

export default Settings;
