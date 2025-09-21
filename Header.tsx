import React from 'react';
import { Brain, Menu, Bell, Settings } from 'lucide-react';
import LanguageSelector from './LanguageSelector';
import { User } from '../../types/user';
import { getTranslation } from '../../utils/translations';

interface HeaderProps {
  user?: User;
  onAuthClick: () => void;
  onSignOut?: () => void;
  currentLanguage: string;
  onLanguageChange: (language: string) => void;
}

export default function Header({ user, onAuthClick, onSignOut, currentLanguage, onLanguageChange }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
              <Brain className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Cerebro
              </h1>
              <p className="text-xs text-gray-500">{getTranslation('tagline', currentLanguage)}</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#dashboard" className="text-gray-700 hover:text-blue-600 transition-colors">{getTranslation('dashboard', currentLanguage)}</a>
            <a href="#tools" className="text-gray-700 hover:text-blue-600 transition-colors">{getTranslation('tools', currentLanguage)}</a>
            <a href="#resources" className="text-gray-700 hover:text-blue-600 transition-colors">{getTranslation('resources', currentLanguage)}</a>
            <a href="#support" className="text-gray-700 hover:text-blue-600 transition-colors">{getTranslation('support', currentLanguage)}</a>
          </nav>

          <div className="flex items-center space-x-4">
            <LanguageSelector 
              currentLanguage={currentLanguage}
              onLanguageChange={onLanguageChange}
            />
            
            {user ? (
              <>
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <Bell size={20} />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <Settings size={20} />
                </button>
                <div className="flex items-center space-x-3">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <button
                    onClick={onSignOut}
                    className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    {getTranslation('signOut', currentLanguage)}
                  </button>
                </div>
              </>
            ) : (
              <button
                onClick={onAuthClick}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
              >
                {getTranslation('signIn', currentLanguage)}
              </button>
            )}
            
            <button className="md:hidden p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}