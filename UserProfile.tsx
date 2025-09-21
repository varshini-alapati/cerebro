import React from 'react';
import { Calendar, Target, Award, TrendingUp } from 'lucide-react';
import { User } from '../../types/user';

interface UserProfileProps {
  user: User;
}

export default function UserProfile({ user }: UserProfileProps) {
  const joinedDaysAgo = Math.floor((Date.now() - user.joinDate.getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center space-x-4 mb-6">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-16 h-16 rounded-full object-cover border-4 border-blue-100"
        />
        <div>
          <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
          <p className="text-gray-600">{user.email}</p>
          <p className="text-sm text-gray-500 flex items-center mt-1">
            <Calendar size={14} className="mr-1" />
            Joined {joinedDaysAgo} days ago
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-3 bg-blue-50 rounded-xl">
          <div className="flex items-center justify-center mb-2">
            <TrendingUp className="text-blue-600" size={20} />
          </div>
          <div className="text-2xl font-bold text-blue-600">{user.currentStreak}</div>
          <div className="text-xs text-blue-700">Day Streak</div>
        </div>
        
        <div className="text-center p-3 bg-green-50 rounded-xl">
          <div className="flex items-center justify-center mb-2">
            <Target className="text-green-600" size={20} />
          </div>
          <div className="text-2xl font-bold text-green-600">{user.totalSessions}</div>
          <div className="text-xs text-green-700">Sessions</div>
        </div>
        
        <div className="text-center p-3 bg-purple-50 rounded-xl">
          <div className="flex items-center justify-center mb-2">
            <Award className="text-purple-600" size={20} />
          </div>
          <div className="text-2xl font-bold text-purple-600">5</div>
          <div className="text-xs text-purple-700">Achievements</div>
        </div>
      </div>

      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Preferred Categories</h4>
        <div className="flex flex-wrap gap-2">
          {user.preferredCategories.map((category, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 text-sm rounded-full"
            >
              {category}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl">
        <h4 className="font-semibold text-gray-900 mb-2">Wellness Journey Progress</h4>
        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
          <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full" style={{ width: '68%' }}></div>
        </div>
        <p className="text-sm text-gray-600">You're making great progress on your mental wellness journey!</p>
      </div>
    </div>
  );
}