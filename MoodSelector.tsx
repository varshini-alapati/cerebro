import React, { useState } from 'react';
import { Smile, Meh, Frown, Heart, Zap, Cloud, Coffee, Angry, Copyleft as Sleepy } from 'lucide-react';

const moods = [
  { id: 'happy', label: 'Happy', emoji: '😊', icon: Smile, color: 'from-green-400 to-blue-500', bgColor: 'bg-green-50 hover:bg-green-100' },
  { id: 'calm', label: 'Calm', emoji: '😌', icon: Heart, color: 'from-blue-400 to-purple-500', bgColor: 'bg-blue-50 hover:bg-blue-100' },
  { id: 'energetic', label: 'Energetic', emoji: '⚡', icon: Zap, color: 'from-yellow-400 to-orange-500', bgColor: 'bg-yellow-50 hover:bg-yellow-100' },
  { id: 'neutral', label: 'Neutral', emoji: '😐', icon: Meh, color: 'from-gray-400 to-gray-600', bgColor: 'bg-gray-50 hover:bg-gray-100' },
  { id: 'anxious', label: 'Anxious', emoji: '😰', icon: Cloud, color: 'from-orange-400 to-red-500', bgColor: 'bg-orange-50 hover:bg-orange-100' },
  { id: 'sad', label: 'Sad', emoji: '😢', icon: Frown, color: 'from-indigo-400 to-purple-600', bgColor: 'bg-indigo-50 hover:bg-indigo-100' },
  { id: 'excited', label: 'Excited', emoji: '🤩', icon: Coffee, color: 'from-pink-400 to-red-500', bgColor: 'bg-pink-50 hover:bg-pink-100' },
  { id: 'frustrated', label: 'Frustrated', emoji: '😤', icon: Angry, color: 'from-red-400 to-orange-600', bgColor: 'bg-red-50 hover:bg-red-100' },
  { id: 'tired', label: 'Tired', emoji: '😴', icon: Sleepy, color: 'from-purple-400 to-indigo-600', bgColor: 'bg-purple-50 hover:bg-purple-100' }
];

interface MoodSelectorProps {
  onMoodSelect: (mood: string) => void;
  selectedMood?: string;
}

export default function MoodSelector({ onMoodSelect, selectedMood }: MoodSelectorProps) {
  const [hoveredMood, setHoveredMood] = useState<string | null>(null);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Select Your Mood</h3>
      
      <div className="grid grid-cols-3 gap-4">
        {moods.map((mood) => {
          const IconComponent = mood.icon;
          const isSelected = selectedMood === mood.id;
          const isHovered = hoveredMood === mood.id;
          
          return (
            <button
              key={mood.id}
              onClick={() => onMoodSelect(mood.id)}
              onMouseEnter={() => setHoveredMood(mood.id)}
              onMouseLeave={() => setHoveredMood(null)}
              className={`
                p-4 rounded-xl transition-all duration-200 text-center
                ${mood.bgColor}
                ${isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''}
                transform ${isHovered ? 'scale-105' : 'scale-100'}
              `}
            >
              <div className={`
                w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center
                bg-gradient-to-br ${mood.color}
                ${isHovered || isSelected ? 'shadow-lg' : ''}
              `}>
                <span className="text-white text-xl">{mood.emoji}</span>
              </div>
              <p className="text-sm font-medium text-gray-700">{mood.label}</p>
            </button>
          );
        })}
      </div>
      
      {selectedMood && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800 text-center">
            You're feeling{' '}
            <span className="font-semibold">
              {moods.find(m => m.id === selectedMood)?.label}
            </span>{' '}
            today. Let's find the right support for you.
          </p>
        </div>
      )}
    </div>
  );
}