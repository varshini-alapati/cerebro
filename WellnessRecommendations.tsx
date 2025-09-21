import React, { useState, useEffect } from 'react';
import { Brain, Headphones, Wind, BookOpen, Users, Phone, Sparkles, RefreshCw } from 'lucide-react';

interface Recommendation {
  id: string;
  type: 'exercise' | 'meditation' | 'breathing' | 'journaling' | 'professional' | 'community';
  title: string;
  description: string;
  duration: string;
  category: string;
  icon: any;
  aiGenerated?: boolean;
}

const baseRecommendations: Recommendation[] = [
  {
    id: '1',
    type: 'meditation',
    title: 'Mindful Breathing',
    description: 'A guided breathing exercise to help center your thoughts',
    duration: '5 min',
    category: 'Mindfulness',
    icon: Wind
  },
  {
    id: '2',
    type: 'exercise',
    title: 'Gentle Movement',
    description: 'Light stretching and movement to boost your mood',
    duration: '10 min',
    category: 'Physical Wellness',
    icon: Brain
  },
  {
    id: '3',
    type: 'journaling',
    title: 'Gratitude Reflection',
    description: 'Write down three things you\'re grateful for today',
    duration: '7 min',
    category: 'Self-Reflection',
    icon: BookOpen
  },
  {
    id: '4',
    type: 'meditation',
    title: 'Calming Sounds',
    description: 'Nature sounds and ambient music for relaxation',
    duration: '15 min',
    category: 'Relaxation',
    icon: Headphones
  }
];

const aiGeneratedRecommendations = {
  happy: [
    {
      id: 'ai-h1',
      type: 'exercise',
      title: 'Celebrate with Movement',
      description: 'Channel your positive energy into joyful physical activity',
      duration: '15 min',
      category: 'Energy Channeling',
      icon: Brain,
      aiGenerated: true
    },
    {
      id: 'ai-h2',
      type: 'community',
      title: 'Share Your Joy',
      description: 'Connect with friends or family to spread positive energy',
      duration: '20 min',
      category: 'Social Connection',
      icon: Users,
      aiGenerated: true
    }
  ],
  anxious: [
    {
      id: 'ai-a1',
      type: 'breathing',
      title: 'Anxiety Relief Breathing',
      description: 'Specialized 4-7-8 breathing technique to calm your nervous system',
      duration: '5 min',
      category: 'Anxiety Management',
      icon: Wind,
      aiGenerated: true
    },
    {
      id: 'ai-a2',
      type: 'meditation',
      title: 'Grounding Meditation',
      description: 'Focus on your senses to feel more present and reduce anxiety',
      duration: '8 min',
      category: 'Mindfulness',
      icon: Brain,
      aiGenerated: true
    }
  ],
  sad: [
    {
      id: 'ai-s1',
      type: 'community',
      title: 'Gentle Connection',
      description: 'Reach out to someone who cares about you for emotional support',
      duration: '20 min',
      category: 'Social Support',
      icon: Users,
      aiGenerated: true
    },
    {
      id: 'ai-s2',
      type: 'meditation',
      title: 'Self-Compassion Practice',
      description: 'Guided meditation focused on treating yourself with kindness',
      duration: '12 min',
      category: 'Self-Care',
      icon: Headphones,
      aiGenerated: true
    }
  ],
  excited: [
    {
      id: 'ai-e1',
      type: 'exercise',
      title: 'High-Energy Workout',
      description: 'Channel your excitement into productive physical activity',
      duration: '20 min',
      category: 'Energy Release',
      icon: Brain,
      aiGenerated: true
    },
    {
      id: 'ai-e2',
      type: 'journaling',
      title: 'Excitement Journaling',
      description: 'Capture your positive feelings and what\'s driving your excitement',
      duration: '10 min',
      category: 'Emotional Processing',
      icon: BookOpen,
      aiGenerated: true
    }
  ],
  frustrated: [
    {
      id: 'ai-f1',
      type: 'breathing',
      title: 'Frustration Release',
      description: 'Deep breathing exercises to help process and release frustration',
      duration: '7 min',
      category: 'Emotional Regulation',
      icon: Wind,
      aiGenerated: true
    },
    {
      id: 'ai-f2',
      type: 'exercise',
      title: 'Tension Release Movement',
      description: 'Physical exercises designed to release built-up tension',
      duration: '12 min',
      category: 'Stress Relief',
      icon: Brain,
      aiGenerated: true
    }
  ],
  tired: [
    {
      id: 'ai-t1',
      type: 'meditation',
      title: 'Restorative Rest',
      description: 'Gentle meditation to help restore your energy naturally',
      duration: '10 min',
      category: 'Energy Restoration',
      icon: Headphones,
      aiGenerated: true
    },
    {
      id: 'ai-t2',
      type: 'breathing',
      title: 'Energizing Breath',
      description: 'Breathing techniques to naturally boost your energy levels',
      duration: '5 min',
      category: 'Energy Boost',
      icon: Wind,
      aiGenerated: true
    }
  ]
};

interface WellnessRecommendationsProps {
  selectedMood?: string;
}

export default function WellnessRecommendations({ selectedMood }: WellnessRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<Recommendation[]>(baseRecommendations);
  const [isGenerating, setIsGenerating] = useState(false);

  // Real-time updates when mood changes
  useEffect(() => {
    if (selectedMood) {
      generateAIRecommendations();
    }
  }, [selectedMood]);

  const generateAIRecommendations = () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      if (!selectedMood) {
        setRecommendations(baseRecommendations);
      } else {
        const moodSpecific = aiGeneratedRecommendations[selectedMood as keyof typeof aiGeneratedRecommendations] || [];
        const combined = [...moodSpecific, ...baseRecommendations].slice(0, 4);
        setRecommendations(combined);
      }
      setIsGenerating(false);
    }, 1500);
  };

  useEffect(() => {
    if (selectedMood) {
      generateAIRecommendations();
    }
  }, [selectedMood]);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center">
            <Sparkles className="w-6 h-6 mr-2 text-purple-500" />
            AI-Powered Wellness Recommendations
          </h3>
          <p className="text-gray-600 text-sm">
            {selectedMood 
              ? `Based on your "${selectedMood}" mood, here are personalized AI-generated suggestions.`
              : "Select your mood to receive personalized AI-generated wellness recommendations."
            }
          </p>
        </div>
        <button
          onClick={generateAIRecommendations}
          disabled={isGenerating}
          className="p-2 bg-purple-100 rounded-lg hover:bg-purple-200 transition-colors disabled:opacity-50"
          title="Generate new recommendations"
        >
          <RefreshCw 
            className={`text-purple-600 ${isGenerating ? 'animate-spin' : ''}`} 
            size={16} 
          />
        </button>
      </div>

      {isGenerating ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center">
            <Sparkles className="text-white animate-pulse" size={24} />
          </div>
          <h4 className="font-semibold text-gray-900 mb-2">AI is Analyzing Your Mood...</h4>
          <p className="text-sm text-gray-600">Generating personalized recommendations based on your current emotional state</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((rec) => {
            const IconComponent = rec.icon;
            return (
              <div
                key={rec.id}
                className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-all duration-200 cursor-pointer hover:border-blue-300 group relative"
              >
                {rec.aiGenerated && (
                  <div className="absolute top-2 right-2">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                      <Sparkles size={10} />
                      <span>AI</span>
                    </div>
                  </div>
                )}
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <IconComponent className="text-white" size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{rec.title}</h4>
                    <p className="text-sm text-gray-600 mb-2">{rec.description}</p>
                    <div className="flex items-center space-x-3 text-xs text-gray-500">
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full">{rec.duration}</span>
                      <span>{rec.category}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <Sparkles className="text-white" size={16} />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{getWellnessRecommendationTranslation('aiPersonalization', language)}</h4>
            <p className="text-sm text-gray-600">
              {getWellnessRecommendationTranslation('aiPersonalizationDesc', language)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}