import React, { useState } from 'react';
import { Phone, MessageCircle, MapPin, Clock, Star, Users, BookOpen, AlertCircle } from 'lucide-react';
import PsychologistDirectory from './PsychologistDirectory';
import CrisisSupport from './CrisisSupport';
import TextSupport from './TextSupport';
import LocalResources from './LocalResources';
import OngoingSupport from './OngoingSupport';

const supportOptions = [
  {
    id: 'crisis',
    title: 'Crisis Support',
    description: '24/7 Indian mental health helplines',
    icon: Phone,
    color: 'from-red-500 to-pink-600',
    urgent: true,
    contact: 'Multiple helplines available'
  },
  {
    id: 'therapy',
    title: 'Find a Therapist',
    description: 'Connect with licensed mental health professionals',
    icon: Users,
    color: 'from-blue-500 to-purple-600',
    urgent: false
  },
  {
    id: 'chat',
    title: 'Text Support',
    description: 'AI chat support & human counselor connections',
    icon: MessageCircle,
    color: 'from-green-500 to-teal-600',
    urgent: false,
    contact: 'Multiple chat options available'
  },
  {
    id: 'local',
    title: 'Local Resources',
    description: 'Location-based psychologist finder',
    icon: MapPin,
    color: 'from-purple-500 to-indigo-600',
    urgent: false
  }
];

const resources = [
  {
    title: 'Understanding Mental Health',
    description: 'Learn about common mental health conditions and symptoms',
    icon: BookOpen,
    category: 'Education'
  },
  {
    title: 'Coping Strategies',
    description: 'Evidence-based techniques for managing difficult emotions',
    icon: Star,
    category: 'Skills'
  },
  {
    title: 'Supporting Others',
    description: 'How to help friends and family with their mental health',
    icon: Users,
    category: 'Community'
  },
  {
    title: 'When to Seek Help',
    description: 'Recognizing when professional support is needed',
    icon: AlertCircle,
    category: 'Guidance'
  }
];

export default function ProfessionalSupport() {
  const [activeSection, setActiveSection] = useState<'support' | 'education'>('support');
  const [showPsychologists, setShowPsychologists] = useState(false);
  const [showCrisisSupport, setShowCrisisSupport] = useState(false);
  const [showTextSupport, setShowTextSupport] = useState(false);
  const [showLocalResources, setShowLocalResources] = useState(false);
  const [showOngoingSupport, setShowOngoingSupport] = useState(false);

  if (showPsychologists) {
    return <PsychologistDirectory onBack={() => setShowPsychologists(false)} />;
  }

  if (showCrisisSupport) {
    return <CrisisSupport onBack={() => setShowCrisisSupport(false)} />;
  }

  if (showTextSupport) {
    return <TextSupport onBack={() => setShowTextSupport(false)} />;
  }

  if (showLocalResources) {
    return <LocalResources onBack={() => setShowLocalResources(false)} />;
  }

  if (showOngoingSupport) {
    return <OngoingSupport onBack={() => setShowOngoingSupport(false)} />;
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="mb-6">
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={() => setActiveSection('support')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeSection === 'support'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Professional Support & Resources
          </button>
          <button
            onClick={() => setActiveSection('education')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeSection === 'education'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Ongoing Support & Education
          </button>
        </div>
        <p className="text-gray-600 text-sm">
          {activeSection === 'support'
            ? 'Connect with professional help and support services'
            : 'Educational resources to support your mental wellness journey'
          }
        </p>
      </div>

      {activeSection === 'support' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {supportOptions.map((option) => {
              const IconComponent = option.icon;
              return (
                <div
                  key={option.id}
                  onClick={() => {
                    if (option.id === 'therapy') {
                      setShowPsychologists(true);
                    } else if (option.id === 'crisis') {
                      setShowCrisisSupport(true);
                    } else if (option.id === 'chat') {
                      setShowTextSupport(true);
                    } else if (option.id === 'local') {
                      setShowLocalResources(true);
                    }
                  }}
                  className={`
                    p-4 rounded-xl transition-all duration-200 cursor-pointer
                    ${option.urgent 
                      ? 'bg-red-50 hover:bg-red-100 border border-red-200' 
                      : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                    }
                    hover:shadow-md
                  `}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`
                      w-12 h-12 rounded-xl flex items-center justify-center
                      bg-gradient-to-br ${option.color}
                    `}>
                      <IconComponent className="text-white" size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-semibold mb-1 ${
                        option.urgent ? 'text-red-900' : 'text-gray-900'
                      }`}>
                        {option.title}
                        {option.urgent && (
                          <span className="ml-2 px-2 py-1 bg-red-200 text-red-800 text-xs rounded-full">
                            24/7
                          </span>
                        )}
                      </h4>
                      <p className={`text-sm mb-2 ${
                        option.urgent ? 'text-red-700' : 'text-gray-600'
                      }`}>
                        {option.description}
                      </p>
                      {option.contact && (
                        <p className={`text-sm font-medium ${
                          option.urgent ? 'text-red-800' : 'text-blue-600'
                        }`}>
                          {option.contact}
                        </p>
                      )}
                      {option.id === 'therapy' && (
                        <p className="text-sm text-blue-600 font-medium mt-2">
                          Click to browse therapist directory →
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-blue-50 rounded-xl">
            <h4 className="font-semibold text-blue-900 mb-2">{getProfessionalSupportTranslation('findingProfessionalHelp', language)}</h4>
            <p className="text-sm text-blue-800 mb-3">
              {getProfessionalSupportTranslation('findingHelpDescription', language)}
            </p>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>{getProfessionalSupportTranslation('checkInsurance', language)}</li>
              <li>{getProfessionalSupportTranslation('askReferrals', language)}</li>
              <li>{getProfessionalSupportTranslation('considerOnline', language)}</li>
              <li>{getProfessionalSupportTranslation('dontHesitate', language)}</li>
              <li>{getProfessionalSupportTranslation('useDirectory', language)}</li>
            </ul>
            <button
              onClick={() => setShowPsychologists(true)}
              className="mt-3 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
            >
              {getProfessionalSupportTranslation('browseDirectory', language)}
            </button>
          </div>
        </>
      )}

      {activeSection === 'education' && (
        <div>
          <div className="mb-6">
            <button
              onClick={() => setShowOngoingSupport(true)}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-4 rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-3"
            >
              <BookOpen size={24} />
              <div className="text-left">
                <div className="font-semibold text-lg">Access Educational Resources</div>
                <div className="text-sm opacity-90">Curated articles, videos, and courses for mental wellness</div>
              </div>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resources.map((resource, index) => {
            const IconComponent = resource.icon;
            return (
              <div
                key={index}
                className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-all duration-200 cursor-pointer hover:border-blue-300"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <IconComponent className="text-white" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-semibold text-gray-900">{resource.title}</h4>
                      <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full">
                        {resource.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{resource.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        </div>
      )}
    </div>
  );
}