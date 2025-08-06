import React, { useState } from 'react';
import { Plus, Calendar, Stethoscope, Moon, Pill, UtensilsCrossed, Baby, Trash2, Check } from 'lucide-react';

const BabyCareToDoList = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Hepatitis B Vaccine', category: 'vaccination', dueDate: '2024-08-10', completed: false, priority: 'high' },
    { id: 2, title: '2-Week Checkup', category: 'doctor', dueDate: '2024-08-15', completed: false, priority: 'high' },
    { id: 3, title: 'Track Sleep Pattern (12-16 hours)', category: 'sleep', dueDate: 'Daily', completed: false, priority: 'medium' },
    { id: 4, title: 'Vitamin D Drops', category: 'supplement', dueDate: 'Daily', completed: false, priority: 'medium' },
    { id: 5, title: 'Breastfeeding (8-12 times)', category: 'diet', dueDate: 'Daily', completed: false, priority: 'high' },
    { id: 6, title: 'Tummy Time (5-10 minutes)', category: 'development', dueDate: 'Daily', completed: false, priority: 'medium' },
  ]);

  const [newTask, setNewTask] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('general');
  const [newTaskDate, setNewTaskDate] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const categoryIcons = {
    vaccination: Calendar,
    doctor: Stethoscope,
    sleep: Moon,
    supplement: Pill,
    diet: UtensilsCrossed,
    development: Baby,
    general: Check
  };

  const categoryColors = {
    vaccination: 'bg-red-100 text-red-800 border-red-200',
    doctor: 'bg-blue-100 text-blue-800 border-blue-200',
    sleep: 'bg-purple-100 text-purple-800 border-purple-200',
    supplement: 'bg-green-100 text-green-800 border-green-200',
    diet: 'bg-orange-100 text-orange-800 border-orange-200',
    development: 'bg-pink-100 text-pink-800 border-pink-200',
    general: 'bg-gray-100 text-gray-800 border-gray-200'
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const addTask = () => {
    if (newTask.trim()) {
      const task = {
        id: Date.now(),
        title: newTask,
        category: newTaskCategory,
        dueDate: newTaskDate || 'No date set',
        completed: false,
        priority: 'medium'
      };
      setTasks([...tasks, task]);
      setNewTask('');
      setNewTaskDate('');
      setShowAddForm(false);
    }
  };

  const getTasksByCategory = () => {
    const categories = {};
    tasks.forEach(task => {
      if (!categories[task.category]) {
        categories[task.category] = [];
      }
      categories[task.category].push(task);
    });
    return categories;
  };

  const categorizedTasks = getTasksByCategory();
  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gradient-to-br from-blue-50 to-pink-50 min-h-screen">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Baby Care Checklist</h1>
            <p className="text-gray-600">Keep track of your little one's care routine</p>
            <div className="mt-3">
              <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                {completedCount} of {tasks.length} completed
              </span>
            </div>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition-colors shadow-lg"
          >
            <Plus size={20} />
            Add Task
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-green-500 h-full transition-all duration-500"
              style={{ width: `${tasks.length ? (completedCount / tasks.length) * 100 : 0}%` }}
            ></div>
          </div>
        </div>

        {/* Add Task Form */}
        {showAddForm && (
          <div className="bg-gray-50 rounded-xl p-6 mb-8 border-2 border-dashed border-gray-300">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Add New Task</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Task description"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <select
                value={newTaskCategory}
                onChange={(e) => setNewTaskCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="general">General</option>
                <option value="vaccination">Vaccination</option>
                <option value="doctor">Doctor Visit</option>
                <option value="sleep">Sleep</option>
                <option value="supplement">Supplement</option>
                <option value="diet">Diet/Feeding</option>
                <option value="development">Development</option>
              </select>
              <input
                type="date"
                value={newTaskDate}
                onChange={(e) => setNewTaskDate(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={addTask}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Add Task
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Task Categories */}
        <div className="space-y-6">
          {Object.entries(categorizedTasks).map(([category, categoryTasks]) => {
            const IconComponent = categoryIcons[category];
            return (
              <div key={category} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                <div className={`px-6 py-4 border-b ${categoryColors[category]} border-opacity-50`}>
                  <div className="flex items-center gap-3">
                    <IconComponent size={24} />
                    <h2 className="text-lg font-semibold capitalize">
                      {category === 'diet' ? 'Feeding & Diet' : category}
                    </h2>
                    <span className="ml-auto bg-white bg-opacity-70 px-2 py-1 rounded-full text-sm">
                      {categoryTasks.filter(t => !t.completed).length} pending
                    </span>
                  </div>
                </div>
                
                <div className="divide-y divide-gray-100">
                  {categoryTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`p-6 flex items-center gap-4 hover:bg-gray-50 transition-colors ${
                        task.completed ? 'opacity-60' : ''
                      }`}
                    >
                      <button
                        onClick={() => toggleTask(task.id)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          task.completed
                            ? 'bg-green-500 border-green-500 text-white'
                            : 'border-gray-300 hover:border-green-500'
                        }`}
                      >
                        {task.completed && <Check size={14} />}
                      </button>
                      
                      <div className="flex-1">
                        <h3 className={`font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                          {task.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Due: {task.dueDate}
                        </p>
                      </div>
                      
                      {task.priority === 'high' && (
                        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                          High Priority
                        </span>
                      )}
                      
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {tasks.length === 0 && (
          <div className="text-center py-12">
            <Baby size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl text-gray-500 mb-2">No tasks yet</h3>
            <p className="text-gray-400">Add your first baby care task to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BabyCareToDoList;