import React, { useState, useEffect } from 'react';
import { Activity, Heart, Wind, BookOpen, Music, Smile, Play, Pause, RotateCcw, Save } from 'lucide-react';

const tools = [
  {
    id: 'breathing',
    title: 'Breathing Exercise',
    description: 'Guided breathing to reduce anxiety',
    icon: Wind,
    color: 'from-blue-400 to-cyan-500',
    bgColor: 'bg-blue-50'
  },
  {
    id: 'meditation',
    title: 'Quick Meditation',
    description: '5-minute mindfulness session',
    icon: Heart,
    color: 'from-pink-400 to-rose-500',
    bgColor: 'bg-pink-50'
  },
  {
    id: 'journal',
    title: 'Digital Journal',
    description: 'Express your thoughts safely',
    icon: BookOpen,
    color: 'from-purple-400 to-indigo-500',
    bgColor: 'bg-purple-50'
  },
  {
    id: 'music',
    title: 'Mood Music',
    description: 'Curated playlists for wellness',
    icon: Music,
    color: 'from-green-400 to-emerald-500',
    bgColor: 'bg-green-50'
  },
  {
    id: 'exercise',
    title: 'Movement Break',
    description: 'Simple exercises for mental clarity',
    icon: Activity,
    color: 'from-orange-400 to-yellow-500',
    bgColor: 'bg-orange-50'
  },
  {
    id: 'gratitude',
    title: 'Gratitude Practice',
    description: 'Focus on positive moments',
    icon: Smile,
    color: 'from-teal-400 to-blue-500',
    bgColor: 'bg-teal-50'
  }
];

const moodMusic = {
  happy: [
    { title: 'Uplifting Acoustic', artist: 'Wellness Sounds', duration: '15:30' },
    { title: 'Joyful Melodies', artist: 'Calm Collective', duration: '12:45' },
    { title: 'Positive Vibes', artist: 'Mindful Music', duration: '18:20' }
  ],
  calm: [
    { title: 'Ocean Waves', artist: 'Nature Sounds', duration: '20:00' },
    { title: 'Gentle Piano', artist: 'Peaceful Moments', duration: '16:15' },
    { title: 'Soft Rainfall', artist: 'Ambient Peace', duration: '25:30' }
  ],
  anxious: [
    { title: 'Anxiety Relief', artist: 'Therapeutic Tones', duration: '10:00' },
    { title: 'Calming Frequencies', artist: 'Stress Relief', duration: '14:20' },
    { title: 'Deep Relaxation', artist: 'Mindful Healing', duration: '22:10' }
  ],
  sad: [
    { title: 'Gentle Comfort', artist: 'Healing Harmonies', duration: '18:45' },
    { title: 'Emotional Support', artist: 'Compassionate Sounds', duration: '16:30' },
    { title: 'Hope & Healing', artist: 'Recovery Rhythms', duration: '21:15' }
  ],
  excited: [
    { title: 'High Energy Beats', artist: 'Motivation Music', duration: '12:30' },
    { title: 'Celebration Sounds', artist: 'Joy Collective', duration: '14:15' },
    { title: 'Victory Vibes', artist: 'Success Sounds', duration: '16:45' }
  ],
  frustrated: [
    { title: 'Anger Release', artist: 'Emotional Balance', duration: '11:20' },
    { title: 'Tension Relief', artist: 'Calm Control', duration: '13:40' },
    { title: 'Peaceful Resolution', artist: 'Harmony Helpers', duration: '15:55' }
  ],
  tired: [
    { title: 'Energy Restoration', artist: 'Revive Sounds', duration: '18:00' },
    { title: 'Gentle Awakening', artist: 'Morning Motivation', duration: '14:30' },
    { title: 'Refreshing Rhythms', artist: 'Renewal Music', duration: '20:15' }
  ]
};

interface InteractiveToolsProps {
  selectedMood?: string;
}

const InteractiveTools: React.FC<InteractiveToolsProps> = ({ selectedMood }) => {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [breathingTimer, setBreathingTimer] = useState(0);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [isBreathingActive, setIsBreathingActive] = useState(false);
  const [meditationTimer, setMeditationTimer] = useState(300); // 5 minutes default
  const [isMeditationActive, setIsMeditationActive] = useState(false);
  const [journalText, setJournalText] = useState('');
  const [savedEntries, setSavedEntries] = useState<string[]>([]);
  const [exerciseStep, setExerciseStep] = useState(0);

  const breathingCycle = [
    { phase: 'inhale', duration: 4, instruction: 'Breathe In' },
    { phase: 'hold', duration: 7, instruction: 'Hold' },
    { phase: 'exhale', duration: 8, instruction: 'Breathe Out' }
  ];

  const exercises = {
    happy: [
      { name: 'Shoulder Rolls', instruction: 'Roll your shoulders back 5 times', duration: 30 },
      { name: 'Arm Stretches', instruction: 'Stretch your arms above your head', duration: 20 },
      { name: 'Gentle Twists', instruction: 'Twist your torso left and right', duration: 30 }
    ],
    anxious: [
      { name: 'Progressive Relaxation', instruction: 'Tense and release each muscle group', duration: 60 },
      { name: 'Neck Stretches', instruction: 'Gently stretch your neck side to side', duration: 30 },
      { name: 'Deep Breathing', instruction: 'Take slow, deep breaths', duration: 45 }
    ],
    sad: [
      { name: 'Gentle Movement', instruction: 'Slowly move your arms in circles', duration: 40 },
      { name: 'Heart Opening', instruction: 'Open your chest and breathe deeply', duration: 30 },
      { name: 'Grounding Steps', instruction: 'Take 10 mindful steps in place', duration: 50 }
    ],
    excited: [
      { name: 'Energy Release', instruction: 'Jump in place 10 times', duration: 30 },
      { name: 'Victory Pose', instruction: 'Raise your arms up high and hold', duration: 20 },
      { name: 'Happy Dance', instruction: 'Move your body to release excitement', duration: 45 }
    ],
    frustrated: [
      { name: 'Tension Release', instruction: 'Clench and release your fists', duration: 30 },
      { name: 'Shoulder Shrugs', instruction: 'Shrug your shoulders up and down', duration: 25 },
      { name: 'Calming Stretches', instruction: 'Stretch your arms and breathe deeply', duration: 40 }
    ],
    tired: [
      { name: 'Gentle Wake-up', instruction: 'Slowly roll your shoulders', duration: 30 },
      { name: 'Energy Boost', instruction: 'March in place gently', duration: 35 },
      { name: 'Refreshing Stretch', instruction: 'Reach up and stretch your whole body', duration: 25 }
    ]
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isBreathingActive) {
      interval = setInterval(() => {
        setBreathingTimer(prev => {
          const currentCycle = breathingCycle.find(c => c.phase === breathingPhase);
          if (prev >= (currentCycle?.duration || 4)) {
            // Move to next phase
            const currentIndex = breathingCycle.findIndex(c => c.phase === breathingPhase);
            const nextIndex = (currentIndex + 1) % breathingCycle.length;
            setBreathingPhase(breathingCycle[nextIndex].phase as 'inhale' | 'hold' | 'exhale');
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isBreathingActive, breathingPhase]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isMeditationActive && meditationTimer > 0) {
      interval = setInterval(() => {
        setMeditationTimer(prev => prev - 1);
      }, 1000);
    }

    if (meditationTimer === 0 && isMeditationActive) {
      setIsMeditationActive(false);
      alert('Meditation session complete! Well done! 🧘‍♀️');
    }

    return () => clearInterval(interval);
  }, [isMeditationActive, meditationTimer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const saveJournalEntry = () => {
    if (journalText.trim()) {
      setSavedEntries(prev => [journalText, ...prev]);
      setJournalText('');
      alert('Journal entry saved! 📝');
    }
  };

  const getCurrentExercises = () => {
    if (!selectedMood) return exercises.anxious; // Default
    return exercises[selectedMood as keyof typeof exercises] || exercises.anxious;
  };

  const getCurrentMusic = () => {
    if (!selectedMood) return moodMusic.calm; // Default
    return moodMusic[selectedMood as keyof typeof moodMusic] || moodMusic.calm;
  };

  const renderToolContent = () => {
    switch (activeTool) {
      case 'breathing':
        const currentCycle = breathingCycle.find(c => c.phase === breathingPhase);
        return (
          <div className="text-center py-8">
            <div className={`w-32 h-32 mx-auto mb-6 rounded-full border-4 flex items-center justify-center transition-all duration-1000 ${
              breathingPhase === 'inhale' ? 'border-blue-400 scale-110' :
              breathingPhase === 'hold' ? 'border-purple-400 scale-105' :
              'border-green-400 scale-95'
            }`}>
              <div className={`w-20 h-20 rounded-full transition-all duration-1000 ${
                breathingPhase === 'inhale' ? 'bg-blue-200 scale-110' :
                breathingPhase === 'hold' ? 'bg-purple-200 scale-105' :
                'bg-green-200 scale-95'
              }`}></div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{currentCycle?.instruction}</h3>
            <p className="text-lg text-gray-600 mb-6">Count: {breathingTimer}</p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setIsBreathingActive(!isBreathingActive)}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
              >
                {isBreathingActive ? <Pause size={16} /> : <Play size={16} />}
                <span>{isBreathingActive ? 'Pause' : 'Start'}</span>
              </button>
              <button
                onClick={() => {
                  setIsBreathingActive(false);
                  setBreathingTimer(0);
                  setBreathingPhase('inhale');
                }}
                className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors flex items-center space-x-2"
              >
                <RotateCcw size={16} />
                <span>Reset</span>
              </button>
            </div>
          </div>
        );

      case 'meditation':
        return (
          <div className="text-center py-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center">
              <div className="text-white text-4xl">🧘‍♀️</div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Mindfulness Meditation</h3>
            <p className="text-3xl font-bold text-purple-600 mb-6">{formatTime(meditationTimer)}</p>
            <div className="flex justify-center space-x-4 mb-6">
              <button
                onClick={() => setIsMeditationActive(!isMeditationActive)}
                className="bg-purple-500 text-white px-6 py-2 rounded-lg hover:bg-purple-600 transition-colors flex items-center space-x-2"
              >
                {isMeditationActive ? <Pause size={16} /> : <Play size={16} />}
                <span>{isMeditationActive ? 'Pause' : 'Start'}</span>
              </button>
              <button
                onClick={() => {
                  setIsMeditationActive(false);
                  setMeditationTimer(300);
                }}
                className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors flex items-center space-x-2"
              >
                <RotateCcw size={16} />
                <span>Reset</span>
              </button>
            </div>
            <div className="flex justify-center space-x-2">
              <button
                onClick={() => setMeditationTimer(300)}
                className={`px-3 py-1 rounded-lg text-sm ${meditationTimer === 300 ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}
              >
                5 min
              </button>
              <button
                onClick={() => setMeditationTimer(600)}
                className={`px-3 py-1 rounded-lg text-sm ${meditationTimer === 600 ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}
              >
                10 min
              </button>
              <button
                onClick={() => setMeditationTimer(900)}
                className={`px-3 py-1 rounded-lg text-sm ${meditationTimer === 900 ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}
              >
                15 min
              </button>
            </div>
          </div>
        );

      case 'journal':
        return (
          <div className="py-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Digital Journal</h3>
            <div className="space-y-4">
              <textarea
                value={journalText}
                onChange={(e) => setJournalText(e.target.value)}
                placeholder="Write your thoughts, feelings, or experiences here... This is your safe space."
                className="w-full h-40 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors resize-none"
              />
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{journalText.length} characters</span>
                <button
                  onClick={saveJournalEntry}
                  disabled={!journalText.trim()}
                  className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save size={16} />
                  <span>Save Entry</span>
                </button>
              </div>
              
              {savedEntries.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Recent Entries</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {savedEntries.slice(0, 3).map((entry, index) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-700 line-clamp-2">{entry}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 'music':
        const currentMusic = getCurrentMusic();
        return (
          <div className="py-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
              Mood Music {selectedMood && `- ${selectedMood.charAt(0).toUpperCase() + selectedMood.slice(1)}`}
            </h3>
            <div className="space-y-3">
              {currentMusic.map((track, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <button className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                    <Play className="text-white ml-1" size={16} />
                  </button>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{track.title}</h4>
                    <p className="text-sm text-gray-600">{track.artist}</p>
                  </div>
                  <span className="text-sm text-gray-500">{track.duration}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-green-50 rounded-lg">
              <p className="text-sm text-green-800 text-center">
                🎵 Music therapy can reduce stress, improve mood, and promote relaxation
              </p>
            </div>
          </div>
        );

      case 'exercise':
        const currentExercises = getCurrentExercises();
        const currentExercise = currentExercises[exerciseStep % currentExercises.length];
        return (
          <div className="text-center py-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Movement Break</h3>
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-full flex items-center justify-center">
              <div className="text-white text-4xl animate-bounce">🏃‍♀️</div>
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">{currentExercise.name}</h4>
            <p className="text-gray-600 mb-4">{currentExercise.instruction}</p>
            <p className="text-sm text-gray-500 mb-6">Duration: {currentExercise.duration} seconds</p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setExerciseStep(prev => prev + 1)}
                className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
              >
                Next Exercise
              </button>
              <button
                onClick={() => setExerciseStep(0)}
                className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Start Over
              </button>
            </div>
            <div className="mt-4 text-sm text-gray-600">
              Exercise {exerciseStep % currentExercises.length + 1} of {currentExercises.length}
            </div>
          </div>
        );

      case 'gratitude':
        return (
          <div className="py-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Gratitude Practice</h3>
            <div className="text-center mb-6">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center">
                <div className="text-white text-3xl">🙏</div>
              </div>
              <p className="text-gray-600 mb-4">
                Take a moment to reflect on the positive aspects of your life. What are you grateful for today?
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-teal-50 rounded-xl text-center">
                  <h4 className="font-semibold text-teal-900 mb-2">Something Small</h4>
                  <p className="text-sm text-teal-700">A moment, gesture, or simple pleasure</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-xl text-center">
                  <h4 className="font-semibold text-blue-900 mb-2">Someone Special</h4>
                  <p className="text-sm text-blue-700">A person who makes a difference</p>
                </div>
                <div className="p-4 bg-green-50 rounded-xl text-center">
                  <h4 className="font-semibold text-green-900 mb-2">Personal Growth</h4>
                  <p className="text-sm text-green-700">Progress you've made recently</p>
                </div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">Daily Gratitude Suggestions</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• The ability to breathe deeply and feel calm</li>
                  <li>• Having access to mental health resources and support</li>
                  <li>• The strength to reach out when you need help</li>
                  <li>• Small moments of peace and clarity in your day</li>
                </ul>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Interactive Wellness Tools</h3>
        <p className="text-gray-600 text-sm">
          Engage with tools designed to support your mental wellness throughout the day.
        </p>
      </div>

      {!activeTool ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {tools.map((tool) => {
            const IconComponent = tool.icon;
            
            return (
              <button
                key={tool.id}
                onClick={() => setActiveTool(tool.id)}
                className={`
                  p-4 rounded-xl transition-all duration-200 text-left
                  ${tool.bgColor} hover:shadow-md transform hover:scale-105
                `}
              >
                <div className={`
                  w-12 h-12 mb-3 rounded-lg flex items-center justify-center
                  bg-gradient-to-br ${tool.color}
                `}>
                  <IconComponent className="text-white" size={24} />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1 text-sm">{tool.title}</h4>
                <p className="text-xs text-gray-600">{tool.description}</p>
              </button>
            );
          })}
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {getInteractiveToolsTranslation(tools.find(t => t.id === activeTool)?.title || '', language)}
            </h3>
            <button
              onClick={() => setActiveTool(null)}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              ✕
            </button>
          </div>
          {renderToolContent()}
        </div>
      )}
    </div>
  );
};

export default InteractiveTools;