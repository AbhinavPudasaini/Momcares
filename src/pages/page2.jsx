import React, { useState } from 'react';
import './page2.css'; // Import the new CSS file
import { useNavigate } from 'react-router-dom';

const PageTwo = () => {
  const [userType, setUserType] = useState(null);
  const [location, setLocation] = useState('');
  const [pregnancyWeek, setPregnancyWeek] = useState('');
  const [daysBorn, setDaysBorn] = useState('');
  const navigate = useNavigate();

  const handleUserTypeSelect = (type) => {
    setUserType(type);
    // Reset specific inputs when user type changes
    setPregnancyWeek('');
    setDaysBorn('');
  };

  const handleContinue = async () => {
    // Save data to electron-store
    if (window.electronStore) {
      await window.electronStore.set('userType', userType);
      await window.electronStore.set('location', location);
      if (userType === 'Mom') {
        await window.electronStore.set('pregnancyWeek', pregnancyWeek);
      } else if (userType === 'Child') {
        await window.electronStore.set('daysBorn', daysBorn);
      }
    }

    // Conditional navigation
    if (userType === 'Mom') {
      navigate('/dashboard');
    } else if (userType === 'Child') {
      navigate('/child-dashboard');
    } else {
      alert('Please select if you are a Mom or a Child.');
    }
  };

  return (
    <div className="page2-container">
      {/* Left Section - Welcome */}
      <div className="left-section">
        <div className="logo-container">
          {/* Replace with your actual logo or an SVG/Image component */}
          <span className="logo-text">G</span>
        </div>
        <h1 className="welcome-title">Welcome to DoctorG</h1>
        <p className="welcome-subtitle">
          Your personalized health companion for every stage of motherhood.
        </p>
      </div>

      {/* Right Section - Questions */}
      <div className="right-section">
        <h2 className="question-title">Tell us about yourself...</h2>

        <div className="selection-buttons">
          <button
            className="selection-button"
            style={{ borderColor: userType === 'Mom' ? '#FF637E' : '#ccc', backgroundColor: userType === 'Mom' ? '#FF637E' : '#FFFFFF', color: userType === 'Mom' ? '#FFF' : '#333' }}
            onClick={() => handleUserTypeSelect('Mom')}
          >
            I am a Mom
          </button>
          <button
            className="selection-button"
            style={{ borderColor: userType === 'Child' ? '#FF637E' : '#ccc', backgroundColor: userType === 'Child' ? '#FF637E' : '#FFFFFF', color: userType === 'Child' ? '#FFF' : '#333' }}
            onClick={() => handleUserTypeSelect('Child')}
          >
            I am a Child
          </button>
        </div>

        {userType === 'Mom' && (
          <div className="input-group">
            <label htmlFor="pregnancyWeek" className="input-label">What is your pregnancy week?</label>
            <input
              type="number"
              id="pregnancyWeek"
              className="text-input"
              placeholder="e.g., 20"
              value={pregnancyWeek}
              onChange={(e) => setPregnancyWeek(e.target.value)}
            />
          </div>
        )}

        {userType === 'Child' && (
          <div className="input-group">
            <label htmlFor="daysBorn" className="input-label">How many days old is the child?</label>
            <input
              type="number"
              id="daysBorn"
              className="text-input"
              placeholder="e.g., 30"
              value={daysBorn}
              onChange={(e) => setDaysBorn(e.target.value)}
            />
          </div>
        )}

        <div className="input-group">
          <label htmlFor="location" className="input-label">Where are you located?</label>
          <input
            type="text"
            id="location"
            className="text-input"
            placeholder="e.g., New York, USA"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <button className="continue-button" onClick={handleContinue}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default PageTwo;