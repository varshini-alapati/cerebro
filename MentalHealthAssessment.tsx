import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Heart, Brain } from 'lucide-react';
import { MentalHealthAssessment as AssessmentType } from '../../types/user';

interface MentalHealthAssessmentProps {
  onComplete: (assessment: AssessmentType) => void;
  onBack: () => void;
  language: string;
}

const questions = [
  {
    id: 'feelingLately',
    question: 'How have you been feeling lately?',
    type: 'textarea',
    placeholder: 'Share how you\'ve been feeling emotionally and mentally...'
  },
  {
    id: 'whatsOnMind',
    question: 'What\'s been on your mind lately?',
    type: 'textarea',
    placeholder: 'Tell us about any thoughts, worries, or concerns you\'ve been having...'
  },
  {
    id: 'sleepQuality',
    question: 'How have you been sleeping?',
    type: 'select',
    options: [
      { value: 'very-poor', label: 'Very Poor - I barely sleep' },
      { value: 'poor', label: 'Poor - I have trouble sleeping' },
      { value: 'fair', label: 'Fair - Some good nights, some bad' },
      { value: 'good', label: 'Good - I sleep well most nights' },
      { value: 'excellent', label: 'Excellent - I sleep very well' }
    ]
  },
  {
    id: 'appetite',
    question: 'How has your appetite been?',
    type: 'select',
    options: [
      { value: 'much-less', label: 'Much less than usual' },
      { value: 'less', label: 'Less than usual' },
      { value: 'normal', label: 'Normal' },
      { value: 'more', label: 'More than usual' },
      { value: 'much-more', label: 'Much more than usual' }
    ]
  },
  {
    id: 'findingJoy',
    question: 'Are you still finding joy in the things that used to make you happy?',
    type: 'select',
    options: [
      { value: 'not-at-all', label: 'Not at all' },
      { value: 'rarely', label: 'Rarely' },
      { value: 'sometimes', label: 'Sometimes' },
      { value: 'often', label: 'Often' },
      { value: 'always', label: 'Always' }
    ]
  },
  {
    id: 'socialConnection',
    question: 'How connected do you feel to the people around you?',
    type: 'select',
    options: [
      { value: 'very-disconnected', label: 'Very disconnected' },
      { value: 'disconnected', label: 'Disconnected' },
      { value: 'neutral', label: 'Neutral' },
      { value: 'connected', label: 'Connected' },
      { value: 'very-connected', label: 'Very connected' }
    ]
  },
  {
    id: 'familyIssues',
    question: 'Is there anything going on with your friends or family that\'s been upsetting you?',
    type: 'textarea',
    placeholder: 'Share any relationship challenges or family situations affecting you...'
  },
  {
    id: 'copingMethods',
    question: 'How do you usually cope with stress or difficult emotions?',
    type: 'textarea',
    placeholder: 'Describe your current coping strategies and what helps you feel better...'
  },
  {
    id: 'supportSystem',
    question: 'Do you feel like you have enough support around you right now?',
    type: 'select',
    options: [
      { value: 'none', label: 'No support at all' },
      { value: 'little', label: 'Very little support' },
      { value: 'some', label: 'Some support' },
      { value: 'good', label: 'Good support' },
      { value: 'excellent', label: 'Excellent support' }
    ]
  },
  {
    id: 'additionalHelp',
    question: 'I care about you. Is there anything that can be done to help?',
    type: 'textarea',
    placeholder: 'Let us know how we can best support you on your wellness journey...'
  }
];

export default function MentalHealthAssessment({ onComplete, onBack, language }: MentalHealthAssessmentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    } else {
      onBack();
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const assessment: AssessmentType = {
      feelingLately: answers.feelingLately || '',
      whatsOnMind: answers.whatsOnMind || '',
      sleepQuality: (answers.sleepQuality as any) || 'fair',
      appetite: (answers.appetite as any) || 'normal',
      findingJoy: (answers.findingJoy as any) || 'sometimes',
      socialConnection: (answers.socialConnection as any) || 'neutral',
      familyIssues: answers.familyIssues || '',
      copingMethods: answers.copingMethods || '',
      supportSystem: (answers.supportSystem as any) || 'some',
      additionalHelp: answers.additionalHelp || '',
      completedAt: new Date()
    };
    
    onComplete(assessment);
  };

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (isSubmitting) {
    return (
      <div className="p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <Heart className="text-white animate-pulse" size={24} />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Processing Your Assessment</h3>
        <p className="text-gray-600 mb-4">
          Thank you for sharing. We're creating your personalized wellness profile...
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full animate-pulse" style={{ width: '100%' }}></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <Brain className="w-6 h-6 mr-2 text-blue-500" />
            Mental Wellness Assessment
          </h2>
          <span className="text-sm text-gray-500">
            {currentQuestion + 1} of {questions.length}
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        <p className="text-gray-600 text-sm">
          This assessment helps us understand your current mental wellness state and provide personalized support.
        </p>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {currentQ.question}
        </h3>

        {currentQ.type === 'textarea' && (
          <textarea
            value={answers[currentQ.id] || ''}
            onChange={(e) => handleAnswerChange(currentQ.id, e.target.value)}
            placeholder={currentQ.placeholder}
            className="w-full h-32 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
          />
        )}

        {currentQ.type === 'select' && (
          <div className="space-y-3">
            {currentQ.options?.map((option) => (
              <label
                key={option.value}
                className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all duration-200 ${
                  answers[currentQ.id] === option.value
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name={currentQ.id}
                  value={option.value}
                  checked={answers[currentQ.id] === option.value}
                  onChange={(e) => handleAnswerChange(currentQ.id, e.target.value)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${
                  answers[currentQ.id] === option.value
                    ? 'border-blue-500'
                    : 'border-gray-300'
                }`}>
                  {answers[currentQ.id] === option.value && (
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  )}
                </div>
                <span className="text-gray-700">{option.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-between">
        <button
          onClick={handlePrevious}
          className="flex items-center space-x-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors"
        >
          <ArrowLeft size={16} />
          <span>{currentQuestion === 0 ? 'Back' : 'Previous'}</span>
        </button>

        <button
          onClick={handleNext}
          disabled={!answers[currentQ.id]}
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>{currentQuestion === questions.length - 1 ? 'Complete Assessment' : 'Next'}</span>
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
        <p className="text-sm text-green-800 text-center">
          🔒 Your responses are confidential and will be used only to personalize your wellness experience
        </p>
      </div>
    </div>
  );
}