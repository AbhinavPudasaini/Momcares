import React, { useState } from 'react';
import { Play, Clock, X, Check, ChevronLeft, ChevronRight, Book } from 'lucide-react';

const StoryModeApp = () => {
  const [selectedStory, setSelectedStory] = useState(null);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);

  const stories = [
    {
      id: 1,
      title: "The Heart's Journey",
      description: "Learn about cardiovascular health through Maya's morning run adventure.",
      duration: "3 min",
      completed: false,
      featured: true,
      category: "Cardiovascular",
      content: `Maya laced up her running shoes as the first rays of sunlight painted the sky pink. As she stepped out of her house, she placed her hand on her chest and felt the steady rhythm of her heart - about 60 beats per minute at rest.

"Ready for our morning adventure?" she whispered to her heart.

As Maya began her gentle jog down the tree-lined path, something magical happened inside her chest. Her heart, a powerful muscle about the size of her fist, began to beat faster - responding to her body's need for more oxygen and nutrients.

With each heartbeat, her heart pumped oxygen-rich blood through her arteries to every muscle, organ, and cell in her body. The blood traveled through thousands of miles of blood vessels - enough to circle the Earth twice!

As Maya picked up her pace, her heart rate increased from 60 to about 140 beats per minute. This wasn't just beating faster randomly - it was her body's incredible adaptation system at work. Her heart was delivering exactly what her muscles needed to keep moving.

"You're amazing," Maya smiled, feeling the strength and endurance that came from months of regular exercise. She knew that each run was making her heart stronger, just like any other muscle that gets regular exercise.

By the end of her 30-minute run, Maya had given her heart an excellent workout. Regular cardiovascular exercise like this helps reduce the risk of heart disease, lowers blood pressure, and improves overall heart health.

As Maya walked home, her breathing gradually returned to normal, and her heart rate slowly decreased. She felt energized and grateful for her body's incredible cardiovascular system - truly a journey of the heart.`
    },
    {
      id: 2,
      title: "The Mindful Garden",
      description: "Discover stress management through Emma's garden meditation practice.",
      duration: "4 min",
      completed: true,
      featured: false,
      category: "Mental Health",
      content: `Emma knelt in her garden, surrounded by vibrant flowers and the gentle hum of bees. The morning dew sparkled on the leaves as she took a deep breath, preparing for her daily mindfulness practice.

"Let's plant some peace," she whispered to herself.

As Emma began tending to her plants, she noticed how her mind, usually racing with thoughts about work and responsibilities, started to slow down. The simple act of focusing on the present moment - the feeling of soil between her fingers, the scent of lavender, the warmth of sunlight on her back - was like medicine for her stressed mind.

Neuroscience tells us that mindfulness practices like Emma's garden meditation can actually change the brain. Regular mindfulness reduces activity in the amygdala, the brain's alarm system, while strengthening the prefrontal cortex, which helps with decision-making and emotional regulation.

Emma practiced the "5-4-3-2-1" grounding technique as she gardened: She noticed 5 things she could see (butterflies, roses, green leaves, blue sky, garden tools), 4 things she could touch (soft petals, rough bark, smooth stones, cool soil), 3 things she could hear (bird songs, rustling leaves, distant laughter), 2 things she could smell (fresh herbs, blooming jasmine), and 1 thing she could taste (the fresh morning air).

After 20 minutes in her mindful garden, Emma felt her stress levels significantly decrease. Her cortisol levels had dropped, her blood pressure was lower, and her mind felt clear and focused.

This daily practice had become Emma's natural stress management system - as essential to her wellbeing as watering her plants was to their growth.`
    },
    {
      id: 3,
      title: "The Sleep Symphony",
      description: "Explore the science of rest through David's journey to better sleep.",
      duration: "5 min",
      completed: false,
      featured: false,
      category: "Sleep Health",
      content: `David dimmed the lights in his bedroom and began his nightly ritual, unaware that he was about to conduct one of the most important symphonies of his day - the symphony of sleep.

As he put away his phone and picked up a book, David was already preparing his brain for the complex process that lay ahead. The absence of blue light from screens allowed his pineal gland to begin producing melatonin, nature's sleep signal.

"Time to let my brain recharge," David thought as he settled into bed.

As David drifted off, his brain began its nightly housekeeping routine. During the first stage of sleep, his brain waves slowed from the busy beta waves of wakefulness to the gentler alpha waves of relaxation.

Soon, David entered deeper sleep stages where something remarkable happened: his brain's glymphatic system activated. Like a nighttime cleaning crew, this system flushed out toxins that had accumulated during the day, including amyloid plaques associated with Alzheimer's disease.

During REM sleep, David's brain consolidated memories from the day, transferring important information from short-term to long-term memory. His creative problem-solving abilities were being refreshed, and his emotional processing centers were being reset.

David's body was also hard at work. Growth hormone surged through his system, repairing tissues and supporting his immune system. His muscles relaxed completely, and his core body temperature dropped slightly to optimize the restoration process.

After completing several 90-minute sleep cycles throughout the night, David woke up feeling refreshed and alert. His 7-8 hours of quality sleep had given his body and mind everything they needed to function optimally.

The sleep symphony had played perfectly, setting David up for another successful day.`
    },
    {
      id: 4,
      title: "The Nutrition Navigator",
      description: "Follow Sarah's exploration of balanced eating and nutrition science.",
      duration: "4 min",
      completed: false,
      featured: false,
      category: "Nutrition",
      content: `Sarah stood in her kitchen, surrounded by colorful ingredients, ready to create not just a meal, but a masterpiece of nutrition. She had learned that eating well wasn't about restriction - it was about nourishment and understanding.

"Every bite is information for my cells," Sarah reminded herself as she began preparing her rainbow salad.

As Sarah chopped vibrant red bell peppers, she thought about the vitamin C and antioxidants that would support her immune system. The orange carrots provided beta-carotene for healthy vision, while the dark leafy spinach was packed with iron and folate.

Sarah had discovered that her body was like a sophisticated chemistry lab. The proteins from the grilled chicken would break down into amino acids - the building blocks her muscles needed for repair and growth. The complex carbohydrates from quinoa would provide steady energy throughout the afternoon, avoiding the blood sugar spikes that came from processed foods.

The healthy fats from avocado and olive oil weren't just delicious - they were essential for hormone production and helping her body absorb fat-soluble vitamins A, D, E, and K.

As Sarah ate her carefully crafted meal, she practiced mindful eating. She chewed slowly, savoring each flavor while allowing her body's natural satiety signals to guide her. This gave her brain the 20 minutes it needed to register fullness and satisfaction.

Sarah had learned that nutrition wasn't about perfection - it was about progress and balance. The 80/20 rule she followed meant that 80% of her choices were nutrient-dense whole foods, while 20% could include treats and less optimal choices without guilt.

By the end of her meal, Sarah felt energized and satisfied, knowing she had provided her body with exactly what it needed to thrive.`
    }
  ];

  const featuredStory = stories.find(story => story.featured) || stories[0];
  const userStories = stories.filter(story => !story.featured);

  const openStory = (story) => {
    setSelectedStory(story);
  };

  const closeStory = () => {
    setSelectedStory(null);
  };

  const nextStory = () => {
    const currentIndex = userStories.findIndex(story => story.id === selectedStory.id);
    if (currentIndex < userStories.length - 1) {
      setSelectedStory(userStories[currentIndex + 1]);
    }
  };

  const prevStory = () => {
    const currentIndex = userStories.findIndex(story => story.id === selectedStory.id);
    if (currentIndex > 0) {
      setSelectedStory(userStories[currentIndex - 1]);
    }
  };

  const StoryCard = ({ story, isFeatured = false }) => (
    <div 
      className={`${isFeatured ? 'bg-gradient-to-br from-blue-500 via-purple-600 to-purple-700 text-white p-6' : 'bg-gray-100 p-4'} rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg`}
      onClick={() => openStory(story)}
    >
      {isFeatured && (
        <div className="flex items-center gap-2 mb-3">
          <Book size={18} />
          <span className="text-sm font-medium">Today's Featured Story</span>
        </div>
      )}
      
      {!isFeatured && (
        <div className="flex items-center justify-center h-24 mb-4 bg-gray-200 rounded-xl">
          <Book size={40} className="text-gray-400" />
          {story.completed && (
            <div className="absolute bg-green-500 text-white rounded-full p-1 ml-8 -mt-8">
              <Check size={16} />
            </div>
          )}
        </div>
      )}
      
      <h3 className={`${isFeatured ? 'text-xl' : 'text-lg'} font-bold mb-2`}>
        {story.title}
      </h3>
      
      <p className={`${isFeatured ? 'text-blue-100' : 'text-gray-600'} mb-4 line-clamp-2`}>
        {story.description}
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock size={16} className={isFeatured ? 'text-blue-200' : 'text-gray-500'} />
          <span className={`text-sm ${isFeatured ? 'text-blue-200' : 'text-gray-500'}`}>
            {story.duration}
          </span>
        </div>
        
        {isFeatured && (
          <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-full flex items-center gap-2 transition-all duration-300">
            <Play size={16} />
            Start Reading
          </button>
        )}
      </div>
    </div>
  );

  const StoryModal = ({ story, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{story.title}</h2>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-sm text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                {story.category}
              </span>
              <div className="flex items-center gap-1 text-gray-500">
                <Clock size={16} />
                <span className="text-sm">{story.duration}</span>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <div className="prose max-w-none">
            {story.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        
        <div className="p-6 border-t bg-gray-50">
          <div className="flex items-center justify-between">
            <button 
              onClick={prevStory}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-purple-600 transition-colors"
            >
              <ChevronLeft size={20} />
              Previous Story
            </button>
            
            <button 
              onClick={() => {
                // Mark as completed logic would go here
                onClose();
              }}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full transition-colors"
            >
              Mark as Complete
            </button>
            
            <button 
              onClick={nextStory}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-purple-600 transition-colors"
            >
              Next Story
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Story Mode</h1>
          <p className="text-gray-600">Learn through engaging health stories</p>
        </div>

        {/* Featured Story */}
        <div className="mb-8">
          <StoryCard story={featuredStory} isFeatured={true} />
        </div>

        {/* Your Stories Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Your Stories</h2>
            <div className="flex gap-2">
              <button className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userStories.map(story => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </div>

        {/* Story Modal */}
        {selectedStory && (
          <StoryModal story={selectedStory} onClose={closeStory} />
        )}
      </div>
    </div>
  );
};

export default StoryModeApp;