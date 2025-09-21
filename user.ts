export interface User {
  id: string;
  email: string;
  name: string;
  gender: 'male' | 'female' | 'non-binary' | 'prefer-not-to-say';
  dateOfBirth: Date;
  language: string;
  mentalHealthAssessment: MentalHealthAssessment;
  avatar?: string;
  joinDate: Date;
  currentStreak: number;
  totalSessions: number;
  preferredCategories: string[];
}

export interface MentalHealthAssessment {
  feelingLately: string;
  whatsOnMind: string;
  sleepQuality: 'very-poor' | 'poor' | 'fair' | 'good' | 'excellent';
  appetite: 'much-less' | 'less' | 'normal' | 'more' | 'much-more';
  findingJoy: 'not-at-all' | 'rarely' | 'sometimes' | 'often' | 'always';
  socialConnection: 'very-disconnected' | 'disconnected' | 'neutral' | 'connected' | 'very-connected';
  familyIssues: string;
  copingMethods: string;
  supportSystem: 'none' | 'little' | 'some' | 'good' | 'excellent';
  additionalHelp: string;
  completedAt: Date;
}

export interface MoodEntry {
  id: string;
  userId: string;
  mood: string;
  intensity: number;
  timestamp: Date;
  notes?: string;
  factors?: string[];
}

export interface Recommendation {
  id: string;
  type: 'exercise' | 'meditation' | 'breathing' | 'journaling' | 'professional';
  title: string;
  description: string;
  duration: string;
  category: string;
  iconType: string;
}