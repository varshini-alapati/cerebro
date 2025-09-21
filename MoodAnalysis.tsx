import React from 'react';
import { TrendingUp, Brain, Heart, AlertTriangle, Sun, Cloud } from 'lucide-react';
import PsychologistDirectory from './PsychologistDirectory';

interface MoodAnalysisProps {
  selectedMood: string;
  moodHistory?: string[];
}

export default function MoodAnalysis({ selectedMood, moodHistory = [] }: MoodAnalysisProps) {
  const [showPsychologists, setShowPsychologists] = React.useState(false);

  // Real-time analysis updates when mood changes
  React.useEffect(() => {
    if (selectedMood) {
      // Trigger analysis update animation or data refresh
      console.log(`Analyzing mood: ${selectedMood}`);
    }
  }, [selectedMood]);

  if (showPsychologists) {
    return <PsychologistDirectory onBack={() => setShowPsychologists(false)} />;
  }

const moodAnalysis = {
  happy: {
    title: "You're Feeling Happy! 😊",
    description: "Your positive mood is wonderful! This is a great time to build on these good feelings and create lasting wellness habits.",
    insights: [
      "Happy moods often correlate with better decision-making and creativity",
      "This is an ideal time to practice gratitude and mindfulness",
      "Consider sharing your positive energy with others through social connection"
    ],
    recommendations: [
      "Practice gratitude journaling to maintain this positive state",
      "Engage in creative activities or hobbies you enjoy",
      "Connect with friends or family to share your positive energy",
      "Try energizing exercises like dancing or walking outdoors"
    ],
    color: "from-green-400 to-emerald-500",
    bgColor: "bg-green-50",
    icon: Sun,
    riskLevel: "low"
  },
  excited: {
    title: "You're Feeling Excited! 🤩",
    description: "Your excitement is contagious! This high-energy positive state is perfect for tackling new challenges and pursuing your goals.",
    insights: [
      "Excitement often leads to increased motivation and productivity",
      "This is an excellent time for creative projects and goal-setting",
      "High excitement can improve learning and memory formation"
    ],
    recommendations: [
      "Channel your energy into a meaningful project or goal",
      "Share your excitement with others to amplify positive feelings",
      "Try high-energy activities like dancing or sports",
      "Use this momentum to start something you've been putting off"
    ],
    color: "from-pink-400 to-red-500",
    bgColor: "bg-pink-50",
    icon: Sun,
    riskLevel: "low"
  },
  frustrated: {
    title: "You're Feeling Frustrated 😤",
    description: "Frustration is a signal that something needs to change. Let's work together to identify what's bothering you and find healthy ways to address it.",
    insights: [
      "Frustration often indicates unmet needs or blocked goals",
      "Physical activity can help release built-up tension from frustration",
      "This emotion can motivate positive change when channeled constructively"
    ],
    recommendations: [
      "Try physical exercise to release tension and clear your mind",
      "Practice deep breathing to calm your nervous system",
      "Journal about what's causing frustration to gain clarity",
      "Consider talking to someone about what's bothering you"
    ],
    color: "from-red-400 to-orange-600",
    bgColor: "bg-red-50",
    icon: Cloud,
    riskLevel: "medium"
  },
  tired: {
    title: "You're Feeling Tired 😴",
    description: "Feeling tired is your body and mind's way of asking for rest and restoration. It's important to honor these signals and practice gentle self-care.",
    insights: [
      "Mental fatigue is just as important as physical tiredness",
      "Rest and restoration are essential for mental health",
      "Gentle activities can help restore energy without overwhelming you"
    ],
    recommendations: [
      "Practice restorative meditation or gentle breathing exercises",
      "Take short breaks throughout your day to rest",
      "Engage in low-energy activities like listening to calming music",
      "Consider if you need more sleep or if stress is contributing to fatigue"
    ],
    color: "from-purple-400 to-indigo-600",
    bgColor: "bg-purple-50",
    icon: Cloud,
    riskLevel: "low"
  },
  calm: {
    title: "You're Feeling Calm 🧘‍♀️",
    description: "Your calm state is perfect for reflection and mindful activities. This balanced mood supports clear thinking and emotional stability.",
    insights: [
      "Calm states promote better stress management and decision-making",
      "This mood is ideal for learning new coping strategies",
      "Peaceful feelings often lead to improved sleep and focus"
    ],
    recommendations: [
      "Practice deep breathing or meditation to maintain this state",
      "Engage in gentle yoga or stretching exercises",
      "Read something inspiring or educational",
      "Spend time in nature or peaceful environments"
    ],
    color: "from-blue-400 to-cyan-500",
    bgColor: "bg-blue-50",
    icon: Heart,
    riskLevel: "low"
  },
  energetic: {
    title: "You're Feeling Energetic! ⚡",
    description: "Your high energy is fantastic! Channel this vitality into productive activities and physical wellness practices.",
    insights: [
      "High energy levels can boost motivation and productivity",
      "This is an excellent time for physical activities and goal-setting",
      "Energetic moods often improve social interactions and confidence"
    ],
    recommendations: [
      "Engage in physical exercise or sports activities",
      "Tackle challenging tasks or projects you've been postponing",
      "Practice high-energy mindfulness like walking meditation",
      "Connect with others through active social activities"
    ],
    color: "from-yellow-400 to-orange-500",
    bgColor: "bg-yellow-50",
    icon: TrendingUp,
    riskLevel: "low"
  },
  neutral: {
    title: "You're Feeling Neutral 😐",
    description: "A neutral mood is completely normal and can be a stable foundation for growth. It's a good time for self-reflection and planning.",
    insights: [
      "Neutral moods provide emotional stability for clear thinking",
      "This state is ideal for making balanced decisions",
      "It's a good baseline for tracking mood patterns over time"
    ],
    recommendations: [
      "Practice mindfulness to increase self-awareness",
      "Set small, achievable goals for the day",
      "Try gentle activities like journaling or light exercise",
      "Explore new interests or hobbies at your own pace"
    ],
    color: "from-gray-400 to-slate-500",
    bgColor: "bg-gray-50",
    icon: Brain,
    riskLevel: "low"
  },
  anxious: {
    title: "You're Feeling Anxious 😰",
    description: "Anxiety is a common experience, and recognizing it is the first step. Let's work together to find strategies that help you feel more grounded.",
    insights: [
      "Anxiety often signals that something needs attention in your life",
      "Physical symptoms like rapid heartbeat or tension are normal responses",
      "Breathing exercises can quickly help reduce anxiety symptoms"
    ],
    recommendations: [
      "Practice the 4-7-8 breathing technique for immediate relief",
      "Try grounding exercises: name 5 things you see, 4 you hear, 3 you touch",
      "Engage in gentle movement like stretching or walking",
      "Consider talking to someone you trust about your feelings"
    ],
    color: "from-orange-400 to-red-400",
    bgColor: "bg-orange-50",
    icon: AlertTriangle,
    riskLevel: "medium"
  },
  sad: {
    title: "You're Feeling Sad 😢",
    description: "Sadness is a natural human emotion. It's important to acknowledge these feelings and treat yourself with compassion during this time.",
    insights: [
      "Sadness often helps us process difficult experiences or changes",
      "It's important to be gentle with yourself during sad periods",
      "Connecting with others can provide comfort and support"
    ],
    recommendations: [
      "Practice self-compassion and avoid self-judgment",
      "Reach out to a trusted friend, family member, or counselor",
      "Engage in gentle, nurturing activities like warm baths or soft music",
      "Consider journaling to express and process your emotions"
    ],
    color: "from-indigo-400 to-purple-500",
    bgColor: "bg-indigo-50",
    icon: Cloud,
    riskLevel: "medium"
  }
};

  if (!selectedMood) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <div className="text-center py-8">
          <Brain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-500 mb-2">Select Your Mood</h3>
          <p className="text-gray-400">Choose how you're feeling to get personalized insights and recommendations</p>
        </div>
      </div>
    );
  }

  const analysis = moodAnalysis[selectedMood as keyof typeof moodAnalysis];
  const IconComponent = analysis.icon;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className={`${analysis.bgColor} rounded-xl p-4 mb-6`}>
        <div className="flex items-center space-x-3 mb-3">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${analysis.color} flex items-center justify-center`}>
            <IconComponent className="text-white" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{analysis.title}</h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                analysis.riskLevel === 'low' ? 'bg-green-100 text-green-700' :
                analysis.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {analysis.riskLevel === 'low' ? 'Positive State' : 
                 analysis.riskLevel === 'medium' ? 'Needs Support' : 'Requires Attention'}
              </span>
            </div>
          </div>
        </div>
          <li>• Professional support is available when you need additional help</li>
        <p className="text-gray-700">{analysis.description}</p>
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
            <Brain className="w-5 h-5 mr-2 text-blue-500" />
            Mood Insights
          </h4>
          <ul className="space-y-2">
            {analysis.insights.map((insight, index) => (
              <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                <span>{insight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
            <Heart className="w-5 h-5 mr-2 text-pink-500" />
            Personalized Recommendations
          </h4>
          <div className="grid grid-cols-1 gap-3">
            {analysis.recommendations.map((recommendation, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <p className="text-sm text-gray-700">{recommendation}</p>
              </div>
            ))}
          </div>
        </div>

        {moodHistory.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
              Mood Pattern Analysis
            </h4>
            <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
              <p className="text-sm text-gray-700 mb-2">
                Based on your recent mood patterns, we've noticed:
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• You've been tracking your mood consistently - great job!</li>
                <li>• Your most common mood this week has been "{moodHistory[0] || selectedMood}"</li>
                <li>• Consider exploring the recommended activities to maintain positive patterns</li>
              </ul>
            </div>
          </div>
        )}

        {(analysis.riskLevel === 'medium' || analysis.riskLevel === 'high') && (
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <h5 className="font-medium text-yellow-800 mb-1">Additional Support Available</h5>
                <p className="text-sm text-yellow-700 mb-2">
                  If these feelings persist or become overwhelming, consider reaching out for professional support.
                </p>
                <button className="text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded-lg hover:bg-yellow-200 transition-colors">
                  onClick={() => setShowPsychologists(true)}
                  View Support Resources
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}