import React, { useState, useEffect } from 'react';
import { Plus, Minus, Heart, Baby, Calendar, Clock, Droplets, Scan, Mic, BookOpen, Award, HeartPulse } from 'lucide-react';
import './dash.css';

function QuickAction({ icon, title, subtitle, bgColor }) {
  return (
    <div className="action-button" style={{ backgroundColor: bgColor }}>
      <div className="icon-container">{icon}</div>
      <div className="text">
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}

function Quotes() {
  return (
    <div className="quotes-container">
      <h3 className="quotes-title">Quote of the Day</h3>
      <div className="quote">
        <p>"A baby is something you carry inside you for nine months, in your arms for three years, and in your heart until the day you die."</p>
        <span>- Mary Mason</span>
      </div>
      <div className="quote">
        <p>"The moment a child is born, the mother is also born. She never existed before. The woman existed, but the mother, never. A mother is something absolutely new."</p>
        <span>- Rajneesh</span>
      </div>
    </div>
  );
}

const PregnancyTracker = () => {
  const [waterIntake, setWaterIntake] = useState({ glasses: 6, targetGlasses: 8 });
  const [currentTime, setCurrentTime] = useState(new Date());
  const dueDate = new Date('2025-12-25');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const calculateTimeLeft = () => {
    const difference = dueDate.getTime() - new Date().getTime();
    if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const timeLeft = calculateTimeLeft();

  const getWeeksPregnant = () => {
    const daysPassed = 280 - timeLeft.days;
    return { weeks: Math.floor(daysPassed / 7), days: daysPassed % 7 };
  };

  const pregnancyWeeks = getWeeksPregnant();

  const updateWater = (increment) => {
    setWaterIntake(prev => ({ ...prev, glasses: Math.max(0, prev.glasses + (increment ? 1 : -1)) }));
  };

  const getProgressPercentage = (current, target) => Math.min((current / target) * 100, 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 p-4">
      <div className="main-layout">
        <div className="left-column">
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100 h-full">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Baby className="w-8 h-8 text-pink-500" />
                <h1 className="no" style={{color:"green", fontSize:"35px"}}>My Pregnancy</h1>
              </div>
              <Heart className="w-6 h-6 text-pink-400 animate-pulse" />
            </div>
            <div className="text-center mb-4">
              <p className="text-xl text-gray-600 mb-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Calendar className="w-4 h-4 text-pink-500" />
                <span className="text-xl font-semibold text-gray-800">{pregnancyWeeks.weeks} weeks, {pregnancyWeeks.days} days</span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-4">
              <div className="flex items-center justify-center space-x-1 mb-2">
                <Clock className="w-5 h-5 text-pink-600" />
                <span className="text-lg font-medium text-pink-800">Time until baby arrives</span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="bg-white rounded-lg p-2"><div className="text-xl font-bold text-pink-600">{timeLeft.days}</div><div className="text-lg text-gray-600">Days</div></div>
                <div className="bg-white rounded-lg p-2"><div className="text-xl font-bold text-pink-600">{timeLeft.hours}</div><div className="text-lg text-gray-600">Hours</div></div>
                <div className="bg-white rounded-lg p-2"><div className="text-xl font-bold text-pink-600">{timeLeft.minutes}</div><div className="text-lg text-gray-600">Min</div></div>
                <div className="bg-white rounded-lg p-2"><div className="text-xl font-bold text-pink-600">{timeLeft.seconds}</div><div className="text-lg text-gray-600">Sec</div></div>
              </div>
            </div>
          </div>
        </div>
        <div className="right-column">
          <div className="today" style={{color: "black", fontSize: "24px", fontWeight: "bold"}}>Today's progress</div>
          <div className="card-main">
            <div className="card">
              <div className="card-header">
                <div className="water-info"><div className="icon-box"><Droplets className="icon" /></div><div><h3 className="title">Water Intake</h3><p className="subtitle">{waterIntake.glasses} / {waterIntake.targetGlasses} glasses</p></div></div>
                <div className="button-group"><button onClick={() => updateWater(false)} className="btn btn-minus"><Minus className="icon-small" /></button><button onClick={() => updateWater(true)} className="btn btn-plus"><Plus className="icon-small plus" /></button></div>
              </div>
              <div className="progress-container"><div className="progress-bar" style={{ width: `${getProgressPercentage(waterIntake.glasses, waterIntake.targetGlasses)}%` }}></div></div>
            </div>
            <div className="card">
              <div className="card-header">
                <div className="water-info"><div className="icon-box"></div><div><h3 className="title">Nutritions</h3><p className="subtitle">{waterIntake.glasses} / {waterIntake.targetGlasses} glasses</p></div></div>
                <div className="button-group"><button onClick={() => updateWater(false)} className="btn btn-minus"><Minus className="icon-small" /></button><button onClick={() => updateWater(true)} className="btn btn-plus"><Plus className="icon-small plus" /></button></div>
              </div>
              <div className="progress-container"><div className="progress-bar" style={{ width: `${getProgressPercentage(waterIntake.glasses, waterIntake.targetGlasses)}%` }}></div></div>
            </div>
          </div>
        </div>
      </div>
      <div className="bottom-section">
        <div className="quick-actions-container">
          <div className="quick" style={{color: "black", fontSize: "24px", fontWeight: "bold"}}>Quick Actions</div>
          <div className="quick-actions">
            <QuickAction icon={<Mic className="icon" />} title="Voice Input" subtitle="Talk with your voice." bgColor="#ffadad" />
            <QuickAction icon={<Scan className="icon" />} title="Food Scan" subtitle="Scan photo to track nutition." bgColor="#ffd6a5" />
            <QuickAction icon={<BookOpen className="icon" />} title="Story Mode" subtitle="Learn through stories" bgColor="#fdffb6" />
            <QuickAction icon={<HeartPulse className="icon" />} title="Medical" subtitle="Ask medical Help." bgColor="#caffbf" />
          </div>
        </div>
        <Quotes />
      </div>
    </div>
  );
}
export default PregnancyTracker;