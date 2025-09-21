import React, { useState, useEffect } from 'react';
import Header from './components/Layout/Header';
import AuthModal from './components/Auth/AuthModal';
import UserProfile from './components/Dashboard/UserProfile';
import MoodSelector from './components/Dashboard/MoodSelector';
import MoodAnalysis from './components/Dashboard/MoodAnalysis';
import MoodTrends from './components/Dashboard/MoodTrends';
import DailyAffirmation from './components/Dashboard/DailyAffirmation';
import WellnessRecommendations from './components/Dashboard/WellnessRecommendations';
import InteractiveTools from './components/Dashboard/InteractiveTools';
import ProfessionalSupport from './components/Dashboard/ProfessionalSupport';
import LanguageSelector from './components/Layout/LanguageSelector';
import { User } from './types/user';
import { getTranslation } from './utils/translations';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [moodHistory, setMoodHistory] = useState<string[]>([]);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const handleAuthSuccess = (userData: User) => {
    setUser(userData);
    setCurrentLanguage(userData.language || 'en');
    setIsAuthModalOpen(false);
  };

  const handleSignOut = () => {
    setUser(null);
    setSelectedMood('');
    setMoodHistory([]);
    setCurrentLanguage('en');
  };

  const handleMoodSelect = (mood: string) => {
    setSelectedMood(mood);
    setMoodHistory(prev => [mood, ...prev.slice(0, 6)]); // Keep last 7 moods
  };

  const handleLanguageChange = (language: string) => {
    setCurrentLanguage(language);
    if (user) {
      setUser(prev => prev ? { ...prev, language } : null);
    }
  };
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <Header 
          onAuthClick={() => setIsAuthModalOpen(true)} 
          currentLanguage={currentLanguage}
          onLanguageChange={handleLanguageChange}
        />
        
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6">
              <div className="text-white font-bold text-3xl">C</div>
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Cerebro
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              {getTranslation('heroDescription', currentLanguage)}
            </p>
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
            >
              {getTranslation('beginJourney', currentLanguage)}
            </button>
          </div>

          {/* Features Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl mx-auto mb-4 flex items-center justify-center">
                <div className="text-white text-2xl">🧠</div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{getTranslation('aiRecommendations', currentLanguage)}</h3>
              <p className="text-gray-600">{getTranslation('aiRecommendationsDesc', currentLanguage)}</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl mx-auto mb-4 flex items-center justify-center">
                <div className="text-white text-2xl">🛠️</div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{getTranslation('interactiveTools', currentLanguage)}</h3>
              <p className="text-gray-600">{getTranslation('interactiveToolsDesc', currentLanguage)}</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl mx-auto mb-4 flex items-center justify-center">
                <div className="text-white text-2xl">🤝</div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{getTranslation('professionalSupport', currentLanguage)}</h3>
              <p className="text-gray-600">{getTranslation('professionalSupportDesc', currentLanguage)}</p>
            </div>
          </div>

          {/* Today's Affirmation Preview */}
          <div className="max-w-2xl mx-auto">
            <DailyAffirmation language={currentLanguage} />
          </div>
        </div>

        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          onAuthSuccess={handleAuthSuccess}
          language={currentLanguage}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header 
        user={user}
        onAuthClick={() => setIsAuthModalOpen(true)}
        onSignOut={handleSignOut}
        currentLanguage={currentLanguage}
        onLanguageChange={handleLanguageChange}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {getTranslation('welcomeBack', currentLanguage).replace('{name}', user.name.split(' ')[0])} 👋
          </h2>
          <p className="text-gray-600">
            {getTranslation('howFeelingToday', currentLanguage)}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6">
            <UserProfile user={user} language={currentLanguage} />
            <MoodSelector 
              onMoodSelect={handleMoodSelect}
              selectedMood={selectedMood}
              language={currentLanguage}
            />
            <MoodAnalysis 
              selectedMood={selectedMood}
              moodHistory={moodHistory}
              language={currentLanguage}
            />
          </div>

          {/* Middle Column */}
          <div className="lg:col-span-1 space-y-6">
            <DailyAffirmation language={currentLanguage} />
            <WellnessRecommendations selectedMood={selectedMood} language={currentLanguage} />
            <MoodTrends 
              selectedMood={selectedMood}
              language={currentLanguage}
            />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1 space-y-6">
            <InteractiveTools selectedMood={selectedMood} language={currentLanguage} />
          </div>
        </div>

        {/* Full Width Section */}
        <div className="mt-8">
          <ProfessionalSupport language={currentLanguage} />
        </div>
      </div>
    </div>
  );
}

export default App;