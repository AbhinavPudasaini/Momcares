import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import PregnancyTracker from './pages/Dashboard';
import './App.css';
import SidebarComponent from './components/sideNav';
import NutritionScanner from './pages/Nutrition';
import StoryModeApp from './pages/story';
import PregnancyAssistant from './pages/Aiassistant';
import BabyCareToDoList from './pages/checklist';
import BabyDash from './pages/babay-dash';
import BabyAssistant from './pages/baby-assist';
import PageTwo from './pages/page2';

function App() {
  const location = useLocation();
  const showSidebar = location.pathname !== '/';

  return (
    <div className="app-container">
      {showSidebar && <SidebarComponent />}
      <Routes>
        <Route path="/" element={<PageTwo />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/child-dashboard" element={<BabyDash />} />
        <Route path="/assistant" element={<PregnancyAssistant />} />
        <Route path="/nutrition-scanner" element={<NutritionScanner />} />
        <Route path="/story-mode" element={<StoryModeApp />} />
        <Route path="/checklist" element={<BabyCareToDoList />} />
        <Route path="/baby-assistant" element={<BabyAssistant />} />
      </Routes>
    </div>
  );
}

export default App;
