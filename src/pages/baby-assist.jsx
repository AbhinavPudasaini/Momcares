import React, { useState } from 'react';
import { Send, Mic, Camera, Heart, Baby, Smile, Video } from 'lucide-react';

export default function BabyAssistant() {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: 'Hello beautiful mama! 💕 I\'m here to support you through this amazing journey. How are you feeling today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const handleSend = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        type: 'user',
        content: message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages([...messages, newMessage]);
      setMessage('');
      
      // Simulate assistant response
      setTimeout(() => {
        const responses = [
          "That sounds wonderful, mama! Remember to take things one day at a time. 🌸",
          "I understand how you're feeling. Pregnancy brings so many emotions, and they're all valid. 💝",
          "You're doing such an amazing job growing your little one. Be gentle with yourself today. 🤱",
          "Those feelings are completely normal during pregnancy. Would you like to talk more about it? 💕"
        ];
        
        const assistantMessage = {
          id: messages.length + 2,
          type: 'assistant',
          content: responses[Math.floor(Math.random() * responses.length)],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        
        setMessages(prev => [...prev, assistantMessage]);
      }, 1000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      let fileMessageContent = '';
      if (file.type.startsWith('image/')) {
        fileMessageContent = '📷 Shared a photo';
      } else if (file.type.startsWith('video/')) {
        fileMessageContent = '🎥 Shared a video';
      } else {
        fileMessageContent = '📎 Shared a file';
      }

      const fileMessage = {
        id: messages.length + 1,
        type: 'user',
        content: fileMessageContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, fileMessage]);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Start recording logic would go here
      setTimeout(() => {
        setIsRecording(false);
      }, 3000);
    }
  };

  const moodSuggestions = [
    { icon: <Heart className="w-4 h-4" />, text: "I'm feeling emotional today", color: "bg-pink-100 text-pink-700" },
    { icon: <Baby className="w-4 h-4" />, text: "Tell me about my baby's development", color: "bg-blue-100 text-blue-700" },
    { icon: <Smile className="w-4 h-4" />, text: "I need some encouragement", color: "bg-green-100 text-green-700" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex" style={{width: '100%'}}>  
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-pink-100 p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-800">Your Baby Companion</h1>
              <p className="text-sm text-gray-500">Always here to listen and support you 💝</p>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                msg.type === 'user' 
                  ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white' 
                  : 'bg-white shadow-sm border border-pink-100 text-gray-800'
              }`}>
                <p className="text-sm">{msg.content}</p>
                <p className={`text-xs mt-1 ${msg.type === 'user' ? 'text-pink-100' : 'text-gray-400'}`}>
                  {msg.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-pink-100 p-4">
          <div className="flex items-end space-x-3">
            <div className="flex-1">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Share what's on your mind, mama..."
                className="w-full px-4 py-3 border border-pink-200 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
                rows="2"
              />
            </div>
            
            {/* Action Buttons */}
            <div className="flex space-x-2">
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <Camera className="w-5 h-5 text-gray-600" />
                </div>
              </label>

              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <Video className="w-5 h-5 text-gray-600" />
                </div>
              </label>
              
              <button
                onClick={toggleRecording}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  isRecording 
                    ? 'bg-red-500 text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Mic className="w-5 h-5" />
              </button>
              
              <button
                onClick={handleSend}
                disabled={!message.trim()}
                className="w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full flex items-center justify-center hover:from-pink-500 hover:to-purple-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-80 bg-white border-l border-pink-100 p-6">
        <div className="space-y-6">
          {/* Welcome Message */}
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Baby className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">You're Not Alone</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Upload the audio, video or image of baby or mother to see progess or any signs of any disease.
            </p>
          </div>

          {/* Quick Mood Buttons */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">How can I help today?</h3>
            <div className="space-y-2">
              {moodSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setMessage(suggestion.text)}
                  className={`w-full p-3 rounded-lg text-left text-sm font-medium ${suggestion.color} hover:opacity-80 transition-opacity flex items-center space-x-2`}
                >
                  {suggestion.icon}
                  <span>{suggestion.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tips Section */}
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">💡 Today's Tip</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Remember to stay hydrated and take short walks when you can. Your body is doing incredible work growing your little one! 🌟
            </p>
          </div>

          {/* Affirmation */}
          <div className="text-center p-4 bg-pink-50 rounded-lg">
            <p className="text-sm font-medium text-pink-700 italic">
              "You are stronger than you know, braver than you feel, and more loved than you can imagine." 💕
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}