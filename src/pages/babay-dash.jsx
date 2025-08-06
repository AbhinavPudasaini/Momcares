import React, { useState } from 'react';
import { Plus, Baby, Scale, Ruler, TrendingUp, Droplets, Calendar, Clock, Target, HelpCircle, CalendarDays } from 'lucide-react';

const HealthTracker = () => {
  const [measurements, setMeasurements] = useState([
    { date: '2w', weight: 3.2, height: 52 },
    { date: '1m', weight: 3.8, height: 53 },
    { date: '2m', weight: 4.4, height: 54 }
  ]);
  
  const [showAddMeasurement, setShowAddMeasurement] = useState(false);
  const [newWeight, setNewWeight] = useState('');
  const [newHeight, setNewHeight] = useState('');

  const handleAddMeasurement = () => {
    if (newWeight && newHeight) {
      const newMeasurement = {
        date: `${measurements.length + 1}m`,
        weight: parseFloat(newWeight),
        height: parseFloat(newHeight)
      };
      setMeasurements([...measurements, newMeasurement]);
      setNewWeight('');
      setNewHeight('');
      setShowAddMeasurement(false);
    }
  };

  const StatCard = ({ icon: Icon, label, value, sublabel, bgColor = 'bg-blue-50', iconColor = 'text-blue-500' }) => (
    <div className={`${bgColor} p-4 rounded-lg flex items-center gap-3`}>
      <Icon className={`${iconColor} w-5 h-5`} />
      <div>
        <p className="text-gray-600 text-sm">{label}</p>
        <p className="font-semibold text-gray-800">{value}</p>
        {sublabel && <p className="text-xs text-gray-500">{sublabel}</p>}
      </div>
    </div>
  );

  const QuickActionButton = ({ icon: Icon, label, sublabel, bgColor = 'bg-blue-50', onClick }) => (
    <button 
      onClick={onClick}
      className={`${bgColor} p-4 rounded-lg flex flex-col items-center gap-2 hover:opacity-80 transition-opacity`}
    >
      <Icon className="w-6 h-6 text-gray-700" />
      <div className="text-center">
        <p className="text-sm font-medium text-gray-800">{label}</p>
        {sublabel && <p className="text-xs text-gray-500">{sublabel}</p>}
      </div>
    </button>
  );

  const TaskItem = ({ icon: Icon, title, subtitle, time, status = 'pending', bgColor = 'bg-yellow-50' }) => (
    <div className={`${bgColor} p-3 rounded-lg flex items-center gap-3`}>
      <Icon className="w-4 h-4 text-gray-600" />
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-800">{title}</p>
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>
      <div className="text-right">
        <p className="text-xs text-gray-500">{time}</p>
        {status === 'overdue' && <p className="text-xs text-red-500">Overdue</p>}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg p-6 mb-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
              <Baby className="w-4 h-4 text-pink-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Baby's Health Tracker</h1>
              <p className="text-gray-600">Today's Overview</p>
            </div>
          </div>
          
          {/* Today's Snapshot */}
          <div className="border-t pt-4">
            <h3 className="text-sm font-medium text-gray-600 mb-3">Today's Snapshot</h3>
            <div className="grid grid-cols-3 gap-4">
              <StatCard 
                icon={Clock} 
                label="Last Feed" 
                value="2 hours ago" 
                bgColor="bg-blue-50" 
                iconColor="text-blue-500" 
              />
              <StatCard 
                icon={Droplets} 
                label="Total Sleep" 
                value="8h 30m" 
                bgColor="bg-purple-50" 
                iconColor="text-purple-500" 
              />
              <StatCard 
                icon={Target} 
                label="Diapers Today" 
                value="6 changes" 
                bgColor="bg-green-50" 
                iconColor="text-green-500" 
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="col-span-2 space-y-6">
            {/* Growth Tracking */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800">Growth Tracking</h2>
                <button 
                  onClick={() => setShowAddMeasurement(!showAddMeasurement)}
                  className="bg-pink-100 text-pink-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-pink-200 transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Measurement
                </button>
              </div>

              {/* Current Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <Scale className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-800">{measurements[measurements.length - 1].weight} kg</p>
                  <p className="text-sm text-gray-600">Weight</p>
                  <p className="text-xs text-gray-400">75th percentile</p>
                </div>
                <div className="text-center">
                  <Ruler className="w-6 h-6 text-green-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-800">{measurements[measurements.length - 1].height} cm</p>
                  <p className="text-sm text-gray-600">Height</p>
                  <p className="text-xs text-gray-400">82nd percentile</p>
                </div>
                <div className="text-center">
                  <TrendingUp className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-800">37 cm</p>
                  <p className="text-sm text-gray-600">Head Circumference</p>
                  <p className="text-xs text-gray-400">78th percentile</p>
                </div>
              </div>

              {/* Add Measurement Form */}
              {showAddMeasurement && (
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Add New Measurement</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Weight (kg)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={newWeight}
                        onChange={(e) => setNewWeight(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="4.5"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Height (cm)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={newHeight}
                        onChange={(e) => setNewHeight(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="55"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={handleAddMeasurement}
                      className="bg-pink-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-pink-600 transition-colors"
                    >
                      Save Measurement
                    </button>
                    <button
                      onClick={() => setShowAddMeasurement(false)}
                      className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-400 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Weight Progress Chart */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-gray-700">Weight Progress</h3>
                  <p className="text-xs text-gray-500">Last 4 weeks</p>
                </div>
                <div className="h-40 bg-gray-50 rounded-lg p-4 relative">
                  <svg className="w-full h-full" viewBox="0 0 300 120">
                    {/* Grid lines */}
                    <defs>
                      <pattern id="grid" width="60" height="24" patternUnits="userSpaceOnUse">
                        <path d="M 60 0 L 0 0 0 24" fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    
                    {/* Weight line */}
                    <polyline
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="3"
                      points={measurements.map((m, i) => `${(i * 100) + 50},${120 - (m.weight * 20)}`).join(' ')}
                    />
                    
                    {/* Data points */}
                    {measurements.map((m, i) => (
                      <circle
                        key={i}
                        cx={(i * 100) + 50}
                        cy={120 - (m.weight * 20)}
                        r="4"
                        fill="#3b82f6"
                      />
                    ))}
                  </svg>
                  
                  {/* X-axis labels */}
                  <div className="absolute bottom-0 left-0 right-0 flex justify-between px-4 text-xs text-gray-500">
                    {measurements.map((m, i) => (
                      <span key={i}>{m.date}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-800">Quick Actions</h2>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <QuickActionButton icon={Baby} label="Food Scan" sublabel="Track baby food" bgColor="bg-blue-50" />
                <QuickActionButton icon={Target} label="Story Mode" sublabel="Learn through Stories" bgColor="bg-green-50" />
                <QuickActionButton icon={CalendarDays} label="Remainders" sublabel="Important dates" bgColor="bg-purple-50" />
                <QuickActionButton icon={HelpCircle} label="Dr. AI" sublabel="Ask Ai using Text, Audio, Image and Video" bgColor="bg-orange-50" />
              </div>
              
              {/* <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-blue-600">Last feed: 2h ago</span>
                  <span className="text-gray-400">New: 4min</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-pink-600">Next weigh in: Tomorrow</span>
                  <span className="text-red-500">Hard weigh-in Tomorrow</span>
                </div>
              </div> */}
            </div>

            {/* Upcoming Tasks */}
            {/* <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-800">Upcoming (4)</h2>
              </div>
              
              <div className="space-y-3">
                <TaskItem 
                  icon={Baby} 
                  title="Next feeding" 
                  subtitle="Time for bottle feeding" 
                  time="10:45 - 1 feeding" 
                  bgColor="bg-blue-50"
                />
                <TaskItem 
                  icon={Droplets} 
                  title="Vitamin D Drops" 
                  subtitle="Daily vitamin supplement" 
                  time="10:00 - Medication" 
                  bgColor="bg-yellow-50"
                />
                <TaskItem 
                  icon={Calendar} 
                  title="Pediatrician Visit" 
                  subtitle="2 month checkup appointment" 
                  time="Tomorrow - Appointment" 
                  bgColor="bg-purple-50"
                />
                <TaskItem 
                  icon={Target} 
                  title="Diaper Change" 
                  subtitle="Check and change if needed" 
                  time="11:00 - Routine" 
                  status="overdue"
                  bgColor="bg-red-50"
                />
              </div>
            </div> */}

            {/* Completed Today */}
            {/* <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-800">Completed Today (1)</h2>
              </div>
              
              <div className="bg-green-50 p-3 rounded-lg">
                <p className="text-sm font-medium text-gray-800">Tummy Time</p>
                <div className="flex justify-between items-center mt-2">
                  <div className="flex gap-4 text-xs text-gray-600">
                    <span>4 minutes</span>
                    <span>1 completed</span>
                    <span>1 total</span>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthTracker;