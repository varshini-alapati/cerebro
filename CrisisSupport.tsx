import React from 'react';
import { Phone, MessageCircle, Globe, Clock, ArrowLeft, ExternalLink } from 'lucide-react';

interface CrisisSupportProps {
  onBack: () => void;
}

const indianHelplines = [
  {
    name: 'Vandrevala Foundation',
    phone: '9999 666 555',
    description: '24/7 mental health helpline providing free counseling',
    availability: '24/7',
    languages: ['English', 'Hindi'],
    type: 'General Mental Health'
  },
  {
    name: 'AASRA',
    phone: '91-9820466726',
    description: 'Suicide prevention and emotional support helpline',
    availability: '24/7',
    languages: ['English', 'Hindi'],
    type: 'Suicide Prevention'
  },
  {
    name: 'iCall',
    phone: '9152987821',
    description: 'Psychosocial helpline by TISS for emotional support',
    availability: 'Mon-Sat 8AM-10PM',
    languages: ['English', 'Hindi', 'Marathi'],
    type: 'Emotional Support'
  },
  {
    name: 'Snehi',
    phone: '91-11-65978181',
    description: 'Crisis intervention and suicide prevention',
    availability: '24/7',
    languages: ['Hindi'],
    type: 'Crisis Intervention'
  },
  {
    name: 'Sumaitri',
    phone: '011-23389090',
    description: 'Emotional support and suicide prevention helpline',
    availability: '24/7',
    languages: ['English', 'Hindi'],
    type: 'Emotional Support'
  },
  {
    name: 'Parivarthan',
    phone: '+91-7676602602',
    description: 'Counseling and mental health support',
    availability: 'Mon-Sat 9AM-6PM',
    languages: ['English', 'Hindi', 'Kannada'],
    type: 'Counseling'
  }
];

export default function CrisisSupport({ onBack }: CrisisSupportProps) {
  const handleCall = (phone: string) => {
    window.open(`tel:${phone}`, '_self');
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Support</span>
        </button>
        <h2 className="text-2xl font-bold text-gray-900">Crisis Support - India</h2>
        <div></div>
      </div>

      <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
        <div className="flex items-start space-x-3">
          <Phone className="w-6 h-6 text-red-600 mt-1" />
          <div>
            <h3 className="font-semibold text-red-900 mb-2">Immediate Help Available</h3>
            <p className="text-red-800 text-sm mb-3">
              If you're in crisis or having thoughts of self-harm, please reach out immediately. 
              These helplines are staffed by trained professionals who care about your wellbeing.
            </p>
            <div className="flex items-center space-x-4 text-sm text-red-700">
              <span className="flex items-center space-x-1">
                <Clock size={14} />
                <span>Available 24/7</span>
              </span>
              <span className="flex items-center space-x-1">
                <Globe size={14} />
                <span>Multiple Languages</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {indianHelplines.map((helpline, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all duration-200 hover:border-red-300"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{helpline.name}</h3>
                <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
                  {helpline.type}
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-green-600">Active</span>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4">{helpline.description}</p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center space-x-2 text-sm">
                <Phone size={14} className="text-gray-400" />
                <span className="font-mono font-semibold text-gray-900">{helpline.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Clock size={14} className="text-gray-400" />
                <span className="text-gray-600">{helpline.availability}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Globe size={14} className="text-gray-400" />
                <span className="text-gray-600">{helpline.languages.join(', ')}</span>
              </div>
            </div>

            <button
              onClick={() => handleCall(helpline.phone)}
              className="w-full bg-gradient-to-r from-red-500 to-pink-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-red-600 hover:to-pink-700 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <Phone size={16} />
              <span>Call Now</span>
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-blue-50 rounded-xl">
          <h4 className="font-semibold text-blue-900 mb-2">What to Expect</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Trained counselors who understand mental health</li>
            <li>• Confidential and non-judgmental support</li>
            <li>• Available in multiple Indian languages</li>
            <li>• Free services with no registration required</li>
          </ul>
        </div>

        <div className="p-4 bg-green-50 rounded-xl">
          <h4 className="font-semibold text-green-900 mb-2">Remember</h4>
          <ul className="text-sm text-green-800 space-y-1">
            <li>• You are not alone in this journey</li>
            <li>• Seeking help is a sign of strength</li>
            <li>• These feelings are temporary and treatable</li>
            <li>• Professional help is available and effective</li>
          </ul>
        </div>
      </div>
    </div>
  );
}