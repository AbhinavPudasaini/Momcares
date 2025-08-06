import React, { useState, useEffect } from 'react';
import { Sidebar, Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import { useNavigate } from 'react-router-dom';
import './SidebarStyles.css'; // custom styles here

export default function SidebarComponent() {
  const navigate = useNavigate();
  const [userType, setUserType] = useState(null);

  useEffect(() => {
    const getUserType = async () => {
      if (window.electronStore) {
        const type = await window.electronStore.get('userType');
        setUserType(type);
      }
    };
    getUserType();
  }, []);

  return (
    <div className="sidebar-container">
      <Sidebar className="custom-sidebar">
        <Menu style={{fontSize: '16px', fontWeight: 'bold', fontFamily: 'Arial, sans-serif', color: '#374151', padding: '10px', gap: '40px'}}>
          
          {userType === 'Mom' && (
            <>
              <MenuItem onClick={() => navigate('/dashboard')}>Dashboard</MenuItem>
              <MenuItem onClick={() => navigate('/assistant')}>Dr Gyno Ai</MenuItem>
              <MenuItem onClick={() => navigate('/nutrition-scanner')}>Nutrition Scanner</MenuItem>
              <MenuItem onClick={() => navigate('/story-mode')}>Story Mode</MenuItem>
              {/* <MenuItem onClick={() => navigate('/qrcode')}>Qr code Generator</MenuItem> */}
            </>
          )}

          {userType === 'Child' && (
            <>
              <MenuItem onClick={() => navigate('/child-dashboard')}>Baby Dashboard</MenuItem>
              <MenuItem onClick={() => navigate('/baby-assistant')}>Baby Assistant</MenuItem>
              <MenuItem onClick={() => navigate('/checklist')}>Checklist</MenuItem>
              <MenuItem onClick={() => navigate('/nutrition-scanner')}>Nutrition Scanner</MenuItem>
              <MenuItem onClick={() => navigate('/story-mode')}>Story Mode</MenuItem>
            </>
          )}
        </Menu>
      </Sidebar>
    </div>
  );
}
