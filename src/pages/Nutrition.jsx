import React, { useState } from 'react';
import { Camera, Upload, Plus, MessageCircle, Clock } from 'lucide-react';
import './nutri.css'; // Assuming you have a CSS file for styles

const NutritionScanner = () => {
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [vitaminA, setVitaminA] = useState('');
  const [todaysFoods, setTodaysFoods] = useState([
    { name: 'Greek Yogurt with ...', time: '08:30', calories: 180, protein: 15, vitaminA: 0, icon: '🥛' },
    { name: 'Grilled Chicken Salad', time: '12:45', calories: 420, protein: 30, vitaminA: 150, icon: '🥗' }
  ]);

  const addFood = () => {
    if (foodName && calories) {
      const newFood = {
        name: foodName,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        calories: parseInt(calories),
        protein: parseInt(protein),
        vitaminA: parseInt(vitaminA),
        icon: '🍽️'
      };
      setTodaysFoods([...todaysFoods, newFood]);
      setFoodName('');
      setCalories('');
      setProtein('');
      setVitaminA('');
    }
  };

  const totalCalories = todaysFoods.reduce((sum, food) => sum + food.calories, 0);
  const calorieGoal = 2000;
  const progressPercentage = Math.min((totalCalories / calorieGoal) * 100, 100);

  const totalProtein = todaysFoods.reduce((sum, food) => sum + (food.protein || 0), 0);
  const proteinGoal = 50;
  const proteinProgressPercentage = Math.min((totalProtein / proteinGoal) * 100, 100);

  const totalVitaminA = todaysFoods.reduce((sum, food) => sum + (food.vitaminA || 0), 0);
  const vitaminAGoal = 900;
  const vitaminAProgressPercentage = Math.min((totalVitaminA / vitaminAGoal) * 100, 100);


  return (
    <>
      <div className="nutrition-page">

     <h1 className="title">Nutrition Scanner</h1>
    <div className="nutrition-scanner">
        
       

      {/* Left Column - Camera & Food Capture */}
      <div className="section camera-section">
        <h2 className="section-title">
          <Camera size={20} />
          Capture Food
        </h2>
        <button className="camera-button">
          <Camera size={24} />
          Open Camera
        </button>
        <div style={{ textAlign: 'center', color: '#64748b', fontSize: '14px' }}>or</div>
        <button className="upload-button">
          <Upload size={20} />
          Upload Image
        </button>
         <div className="ai-assistant">
          <div className="ai-title">
            <MessageCircle size={16} />
            AI Nutritionist
          </div>
          <div className="ai-description">
            Ask about nutrition, meal suggestions, or dietary advice
          </div>
        </div>
        
      </div>
      

      {/* Middle Column - Add Food & Today's Log */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="section add-food-section">
          <h2 className="section-title">
            <Plus size={20} />
            Add Food
          </h2>
          <input
            type="text"
            placeholder="Food name (e.g., Grilled Salmon)"
            className="input-field"
            value={foodName}
            onChange={(e) => setFoodName(e.target.value)}
            />
          <input
            type="number"
            placeholder="Calories"
            className="input-field"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            />
          <input
            type="number"
            placeholder="Protein (g)"
            className="input-field"
            value={protein}
            onChange={(e) => setProtein(e.target.value)}
            />
          <input
            type="number"
            placeholder="Vitamin A (mcg)"
            className="input-field"
            value={vitaminA}
            onChange={(e) => setVitaminA(e.target.value)}
            />
          <button className="add-button" onClick={addFood}>
            <Plus size={16} />
            Add to Log
          </button>
        </div>

        <div className="section">
          <h2 className="section-title">
            <Clock size={20} />
            Today's Food Log
          </h2>
          <div className="food-log">
            {todaysFoods.map((food, index) => (
                <div key={index} className="food-item">
                <div className="food-icon">{food.icon}</div>
                <div className="food-info">
                  <div className="food-name">{food.name}</div>
                  <div className="food-time">{food.time}</div>
                </div>
                <div className="food-calories">{food.calories} cal</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column - Nutrition Insights & AI Assistant */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="section nutrition-insights">
          <h2 className="section-title">Nutrition Insights</h2>
          
          <div className="progress-card">
            <div className="calories-consumed">{totalCalories}</div>
            <div className="calories-goal">of {calorieGoal} calories</div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progressPercentage}%` }}
                ></div>
            </div>
            <div style={{ fontSize: '14px', opacity: 0.9 }}>
              {Math.round(progressPercentage)}% of daily goal
            </div>
          </div>

          <div className="progress-card">
            <div className="calories-consumed">{totalProtein}g</div>
            <div className="calories-goal">of {proteinGoal}g protein</div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${proteinProgressPercentage}%`, backgroundColor: '#3b82f6' }}
                ></div>
            </div>
            <div style={{ fontSize: '14px', opacity: 0.9 }}>
              {Math.round(proteinProgressPercentage)}% of daily goal
            </div>
          </div>

          <div className="progress-card">
            <div className="calories-consumed">{totalVitaminA}mcg</div>
            <div className="calories-goal">of {vitaminAGoal}mcg Vitamin A</div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${vitaminAProgressPercentage}%`, backgroundColor: '#10b981' }}
                ></div>
            </div>
            <div style={{ fontSize: '14px', opacity: 0.9 }}>
              {Math.round(vitaminAProgressPercentage)}% of daily goal
            </div>
          </div>

          <div className="suggestions">
            <div className="suggestion-item">
              <div className="suggestion-title">Protein Boost</div>
              <div>Add 20g protein to reach daily goal</div>
            </div>
            <div className="suggestion-item">
              <div className="suggestion-title">Hydration Reminder</div>
              <div>Drink water with your next meal</div>
            </div>
            <div className="suggestion-item">
              <div className="suggestion-title">Fiber Focus</div>
              <div>Consider adding vegetables to dinner</div>
            </div>
          </div>
        </div>

       
      </div>
    </div>
      </div>

                </>
  );
};

export default NutritionScanner;
