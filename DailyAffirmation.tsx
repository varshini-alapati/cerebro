import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';
import { getTranslation } from '../../utils/translations';

const affirmations = {
  en: [
    "Every small step forward is progress worth celebrating.",
    "You have the strength to overcome any challenge that comes your way.",
    "Your mental health matters, and taking care of it is a sign of wisdom.",
    "Today is a new opportunity to grow and learn about yourself.",
    "You are worthy of love, kindness, and compassion - especially from yourself.",
    "Your feelings are valid, and it's okay to take time to process them.",
    "You have survived 100% of your difficult days so far - you're stronger than you know.",
    "It's okay to not be okay sometimes. Healing is not linear.",
    "You are making a positive difference in the world just by being you.",
    "Your mental wellness journey is unique to you, and that's perfectly okay.",
    "you are worth everything.",
    "every thing is possible, if you are determined.",
    "your voice and presence matters.",
    "your challenges are oppertunities to raise stronger.",
    "you deserve safe love and endless kindness."
  ],
  hi: [
    "आगे बढ़ने का हर छोटा कदम जश्न मनाने योग्य प्रगति है।",
    "आपके पास आने वाली किसी भी चुनौती से पार पाने की शक्ति है।",
    "आपका मानसिक स्वास्थ्य महत्वपूर्ण है, और इसकी देखभाल करना बुद्धिमानी की निशानी है।",
    "आज अपने बारे में बढ़ने और सीखने का एक नया अवसर है।",
    "आप प्रेम, दया और करुणा के योग्य हैं - विशेष रूप से अपने आप से।",
    "आपकी भावनाएं वैध हैं, और उन्हें संसाधित करने के लिए समय लेना ठीक है।",
    "आपने अब तक अपने 100% कठिन दिनों को पार किया है - आप जितना जानते हैं उससे कहीं अधिक मजबूत हैं।",
    "कभी-कभी ठीक न होना ठीक है। उपचार रैखिक नहीं है।",
    "आप केवल अपने होने से ही दुनिया में सकारात्मक बदलाव ला रहे हैं।",
    "आपकी मानसिक कल्याण यात्रा आपके लिए अनूठी है, और यह बिल्कुल ठीक है।"
  ],
  bn: [
    "এগিয়ে যাওয়ার প্রতিটি ছোট পদক্ষেপ উদযাপনের যোগ্য অগ্রগতি।",
    "আপনার পথে আসা যেকোনো চ্যালেঞ্জ অতিক্রম করার শক্তি আপনার আছে।",
    "আপনার মানসিক স্বাস্থ্য গুরুত্বপূর্ণ, এবং এর যত্ন নেওয়া প্রজ্ঞার চিহ্ন।",
    "আজ নিজের সম্পর্কে বৃদ্ধি এবং শেখার একটি নতুন সুযোগ।",
    "আপনি ভালোবাসা, দয়া এবং করুণার যোগ্য - বিশেষ করে নিজের কাছ থেকে।",
    "আপনার অনুভূতিগুলি বৈধ, এবং সেগুলি প্রক্রিয়া করার জন্য সময় নেওয়া ঠিক আছে।",
    "আপনি এখন পর্যন্ত আপনার 100% কঠিন দিনগুলি পার করেছেন - আপনি যতটা জানেন তার চেয়ে শক্তিশালী।",
    "কখনও কখনও ঠিক না থাকা ঠিক আছে। নিরাময় রৈখিক নয়।",
    "আপনি কেবল আপনি হয়ে বিশ্বে ইতিবাচক পরিবর্তন আনছেন।",
    "আপনার মানসিক সুস্থতার যাত্রা আপনার জন্য অনন্য, এবং এটি পুরোপুরি ঠিক আছে।"
  ]
};

interface DailyAffirmationProps {
  language?: string;
}

export default function DailyAffirmation({ language = 'en' }: DailyAffirmationProps) {
  const [currentAffirmation, setCurrentAffirmation] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateNewAffirmation = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const langAffirmations = affirmations[language as keyof typeof affirmations] || affirmations.en;
      const randomIndex = Math.floor(Math.random() * langAffirmations.length);
      setCurrentAffirmation(langAffirmations[randomIndex]);
      setIsGenerating(false);
    }, 1000);
  };

  useEffect(() => {
    // Set a random affirmation on load
    const langAffirmations = affirmations[language as keyof typeof affirmations] || affirmations.en;
    const randomIndex = Math.floor(Math.random() * langAffirmations.length);
    setCurrentAffirmation(langAffirmations[randomIndex]);
  }, [language]);

  return (
    <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 rounded-2xl p-6 text-white shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Sparkles className="text-white" size={20} />
          <h3 className="text-lg font-semibold">{getTranslation('todaysAffirmation', language)}</h3>
        </div>
        <button
          onClick={generateNewAffirmation}
          disabled={isGenerating}
          className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors disabled:opacity-50"
          title={getTranslation('generateNew', language)}
        >
          <RefreshCw 
            className={`text-white ${isGenerating ? 'animate-spin' : ''}`} 
            size={16} 
          />
        </button>
      </div>
      
      <div className="relative">
        <div className="text-lg leading-relaxed font-medium mb-4">
          "{currentAffirmation}"
        </div>
        
        <div className="flex items-center space-x-2 text-white/80 text-sm">
          <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse"></div>
          <span>{getTranslation('generatedWithCare', language) || 'Generated with care for your wellbeing'}</span>
        </div>
      </div>
    </div>
  );
}