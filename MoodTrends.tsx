import React from 'react';
import { BarChart3, Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import { getMoodHistoryTranslation, getLocalizedMonth, getLocalizedMoodName } from '../../utils/translations';

interface MoodTrendsProps {
  selectedMood?: string;
  moodHistory?: Array<{ mood: string; date: string; intensity: number }>;
  language?: string;
}

const moodColors = {
  happy: 'bg-green-400',
  calm: 'bg-blue-400',
  energetic: 'bg-yellow-400',
  neutral: 'bg-gray-400',
  anxious: 'bg-orange-400',
  sad: 'bg-indigo-400'
};

const mockMoodHistory = [
  { mood: 'happy', date: new Date().toISOString().split('T')[0], intensity: 8 },
  { mood: 'calm', date: new Date(Date.now() - 86400000).toISOString().split('T')[0], intensity: 7 },
  { mood: 'anxious', date: new Date(Date.now() - 172800000).toISOString().split('T')[0], intensity: 6 },
  { mood: 'neutral', date: new Date(Date.now() - 259200000).toISOString().split('T')[0], intensity: 5 },
  { mood: 'happy', date: new Date(Date.now() - 345600000).toISOString().split('T')[0], intensity: 9 },
  { mood: 'energetic', date: new Date(Date.now() - 432000000).toISOString().split('T')[0], intensity: 8 },
  { mood: 'calm', date: new Date(Date.now() - 518400000).toISOString().split('T')[0], intensity: 7 }
];

export default function MoodTrends({ selectedMood, moodHistory = mockMoodHistory, language = 'en' }: MoodTrendsProps) {
  const weeklyAverage = moodHistory.reduce((sum, entry) => sum + entry.intensity, 0) / moodHistory.length;
  const trend = moodHistory.length > 1 ? 
    moodHistory[0].intensity - moodHistory[moodHistory.length - 1].intensity : 0;

  const moodCounts = moodHistory.reduce((acc, entry) => {
    acc[entry.mood] = (acc[entry.mood] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const mostCommonMood = Object.entries(moodCounts).reduce((a, b) => 
    moodCounts[a[0]] > moodCounts[b[0]] ? a : b
  )[0];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <BarChart3 className="w-6 h-6 mr-2 text-blue-500" />
          {getMoodHistoryTranslation('moodTrendsAnalytics', language)}
        </h3>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Calendar className="w-4 h-4" />
          <span>{getMoodHistoryTranslation('last7Days', language)}</span>
        </div>
      </div>

      {/* Weekly Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-blue-50 rounded-xl">
          <div className="text-2xl font-bold text-blue-600">{weeklyAverage.toFixed(1)}</div>
          <div className="text-sm text-blue-700">{getMoodHistoryTranslation('weeklyAverage', language)}</div>
          <div className="text-xs text-blue-600 mt-1">{getMoodHistoryTranslation('moodIntensity', language)}</div>
        </div>
        
        <div className="text-center p-4 bg-green-50 rounded-xl">
          <div className="text-2xl font-bold text-green-600 capitalize">{getLocalizedMoodName(mostCommonMood, language)}</div>
          <div className="text-sm text-green-700">{getMoodHistoryTranslation('mostCommon', language)}</div>
          <div className="text-xs text-green-600 mt-1">{getMoodHistoryTranslation('thisWeek', language)}</div>
        </div>
        
        <div className="text-center p-4 bg-purple-50 rounded-xl">
          <div className="flex items-center justify-center text-2xl font-bold text-purple-600">
            {trend > 0 ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
          </div>
          <div className="text-sm text-purple-700">
            {trend > 0 ? getMoodHistoryTranslation('improving', language) : 
             trend < 0 ? getMoodHistoryTranslation('declining', language) : 
             getMoodHistoryTranslation('stable', language)}
          </div>
          <div className="text-xs text-purple-600 mt-1">{getMoodHistoryTranslation('trend', language)}</div>
        </div>
      </div>

      {/* Mood History Visualization */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">{getMoodHistoryTranslation('recentMoodHistory', language)}</h4>
        <div className="space-y-3">
          {moodHistory.slice(0, 5).map((entry, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="text-sm text-gray-500 w-20">
                {new Date(entry.date).toLocaleDateString(language === 'hi' ? 'hi-IN' : language === 'bn' ? 'bn-BD' : language === 'te' ? 'te-IN' : 'en-US', { 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </div>
              <div className={`w-4 h-4 rounded-full ${moodColors[entry.mood as keyof typeof moodColors]}`}></div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 capitalize">{getLocalizedMoodName(entry.mood, language)}</span>
                  <span className="text-sm text-gray-500">{getMoodHistoryTranslation('moodIntensity', language)}: {entry.intensity}/10</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div 
                    className={`h-2 rounded-full ${moodColors[entry.mood as keyof typeof moodColors]}`}
                    style={{ width: `${(entry.intensity / 10) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights */}
      <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
        <h4 className="font-semibold text-gray-900 mb-2">{getMoodHistoryTranslation('weeklyInsights', language)}</h4>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• You've been consistently tracking your mood - excellent self-awareness!</li>
          <li>• Your mood intensity has been {trend > 0 ? getMoodHistoryTranslation('improving', language) : trend < 0 ? getMoodHistoryTranslation('declining', language) : getMoodHistoryTranslation('stable', language)} this week</li>
          <li>• Consider exploring activities that support your "{getLocalizedMoodName(mostCommonMood, language)}" mood state</li>
          {weeklyAverage < 5 && (
            <li className="text-orange-700">• Your average mood intensity is below 5 - consider reaching out for support</li>
          )}
        </ul>
      </div>
    </div>
  );
}