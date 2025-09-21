import React, { useState } from 'react';
import { BookOpen, Video, Headphones, FileText, ExternalLink, Play, Clock, Users, Star, ArrowLeft } from 'lucide-react';

interface EducationalResource {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'video' | 'podcast' | 'guide' | 'course';
  duration: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  url: string;
  thumbnail?: string;
}

const educationalResources: EducationalResource[] = [
  {
    id: '1',
    title: 'Understanding Anxiety: A Complete Guide',
    description: 'Learn about anxiety disorders, symptoms, and evidence-based coping strategies',
    type: 'article',
    duration: '15 min read',
    category: 'Mental Health Basics',
    difficulty: 'Beginner',
    rating: 4.8,
    url: 'https://www.nimh.nih.gov/health/topics/anxiety-disorders',
    thumbnail: 'https://images.pexels.com/photos/3807738/pexels-photo-3807738.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '2',
    title: 'Mindfulness for Teens: Getting Started',
    description: 'Introduction to mindfulness practices specifically designed for young people',
    type: 'video',
    duration: '12 min',
    category: 'Mindfulness',
    difficulty: 'Beginner',
    rating: 4.9,
    url: 'https://www.youtube.com/watch?v=mindfulness-teens',
    thumbnail: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '3',
    title: 'The Science of Depression',
    description: 'Understanding the biological and psychological aspects of depression',
    type: 'podcast',
    duration: '45 min',
    category: 'Mental Health Science',
    difficulty: 'Intermediate',
    rating: 4.7,
    url: 'https://www.spotify.com/depression-science-podcast',
    thumbnail: 'https://images.pexels.com/photos/3807755/pexels-photo-3807755.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '4',
    title: 'Building Resilience in Young Adults',
    description: 'Practical strategies for developing emotional resilience and coping skills',
    type: 'guide',
    duration: '20 min read',
    category: 'Life Skills',
    difficulty: 'Intermediate',
    rating: 4.8,
    url: 'https://www.apa.org/topics/resilience',
    thumbnail: 'https://images.pexels.com/photos/3807760/pexels-photo-3807760.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '5',
    title: 'Cognitive Behavioral Therapy Basics',
    description: 'Learn the fundamentals of CBT and how to apply them in daily life',
    type: 'course',
    duration: '2 hours',
    category: 'Therapy Techniques',
    difficulty: 'Intermediate',
    rating: 4.9,
    url: 'https://www.coursera.org/learn/cbt-basics',
    thumbnail: 'https://images.pexels.com/photos/3807734/pexels-photo-3807734.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '6',
    title: 'Sleep and Mental Health Connection',
    description: 'Understanding how sleep affects mental wellness and tips for better sleep hygiene',
    type: 'article',
    duration: '10 min read',
    category: 'Wellness',
    difficulty: 'Beginner',
    rating: 4.6,
    url: 'https://www.sleepfoundation.org/mental-health',
    thumbnail: 'https://images.pexels.com/photos/3807717/pexels-photo-3807717.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '7',
    title: 'Nutrition and Mood: What You Need to Know',
    description: 'How diet and nutrition impact mental health and emotional well-being',
    type: 'video',
    duration: '18 min',
    category: 'Holistic Health',
    difficulty: 'Beginner',
    rating: 4.5,
    url: 'https://www.youtube.com/watch?v=nutrition-mood',
    thumbnail: 'https://images.pexels.com/photos/3807742/pexels-photo-3807742.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '8',
    title: 'Managing Social Media and Mental Health',
    description: 'Strategies for healthy social media use and protecting your mental wellness online',
    type: 'guide',
    duration: '15 min read',
    category: 'Digital Wellness',
    difficulty: 'Beginner',
    rating: 4.7,
    url: 'https://www.mentalhealthamerica.net/social-media-mental-health',
    thumbnail: 'https://images.pexels.com/photos/3807751/pexels-photo-3807751.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

const categories = ['All', 'Mental Health Basics', 'Mindfulness', 'Life Skills', 'Therapy Techniques', 'Wellness', 'Holistic Health', 'Digital Wellness'];

const typeIcons = {
  article: FileText,
  video: Video,
  podcast: Headphones,
  guide: BookOpen,
  course: Users
};

interface OngoingSupportProps {
  onBack: () => void;
}

export default function OngoingSupport({ onBack }: OngoingSupportProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedResource, setSelectedResource] = useState<EducationalResource | null>(null);

  const filteredResources = selectedCategory === 'All' 
    ? educationalResources 
    : educationalResources.filter(resource => resource.category === selectedCategory);

  const handleResourceClick = (resource: EducationalResource) => {
    setSelectedResource(resource);
    // Open external link
    window.open(resource.url, '_blank');
  };

  if (selectedResource) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <button
          onClick={() => setSelectedResource(null)}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Resources</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <img
              src={selectedResource.thumbnail}
              alt={selectedResource.title}
              className="w-full h-48 object-cover rounded-xl mb-4"
            />
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  selectedResource.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                  selectedResource.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {selectedResource.difficulty}
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {selectedResource.category}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={16} className="text-gray-400" />
                <span className="text-sm text-gray-600">{selectedResource.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.floor(selectedResource.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                  />
                ))}
                <span className="text-sm text-gray-600 ml-2">{selectedResource.rating}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{selectedResource.title}</h2>
            <p className="text-gray-700 leading-relaxed mb-6">{selectedResource.description}</p>
            
            <button
              onClick={() => window.open(selectedResource.url, '_blank')}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2"
            >
              <ExternalLink size={20} />
              <span>Access Resource</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back</span>
        </button>
        <h2 className="text-2xl font-bold text-gray-900">Ongoing Support & Education</h2>
        <div></div>
      </div>

      <div className="mb-6">
        <p className="text-gray-600 mb-4">
          Explore curated educational resources to deepen your understanding of mental wellness and develop new coping strategies.
        </p>
        
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource) => {
          const IconComponent = typeIcons[resource.type];
          return (
            <div
              key={resource.id}
              onClick={() => handleResourceClick(resource)}
              className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all duration-200 cursor-pointer hover:border-blue-300 group"
            >
              <div className="relative mb-4">
                <img
                  src={resource.thumbnail}
                  alt={resource.title}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full p-2">
                  <IconComponent size={16} className="text-blue-600" />
                </div>
                {resource.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-black/50 rounded-full p-3 group-hover:bg-black/70 transition-colors">
                      <Play className="text-white" size={24} />
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    resource.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                    resource.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {resource.difficulty}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Star size={12} className="text-yellow-400 fill-current" />
                    <span className="text-xs text-gray-600">{resource.rating}</span>
                  </div>
                </div>

                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {resource.title}
                </h3>
                
                <p className="text-sm text-gray-600 line-clamp-2">
                  {resource.description}
                </p>

                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="flex items-center space-x-1">
                    <Clock size={12} />
                    <span>{resource.duration}</span>
                  </span>
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                    {resource.category}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-8">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Resources Found</h3>
          <p className="text-gray-600">Try selecting a different category</p>
        </div>
      )}

      <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
        <h4 className="font-semibold text-gray-900 mb-2">Learning Path Recommendations</h4>
        <p className="text-sm text-gray-700 mb-3">
          Start with beginner resources and gradually progress to more advanced materials. Consistent learning supports long-term mental wellness.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="text-center p-3 bg-white rounded-lg">
            <div className="text-green-600 font-semibold mb-1">Week 1-2</div>
            <div className="text-gray-700">Mental Health Basics</div>
          </div>
          <div className="text-center p-3 bg-white rounded-lg">
            <div className="text-yellow-600 font-semibold mb-1">Week 3-4</div>
            <div className="text-gray-700">Coping Strategies</div>
          </div>
          <div className="text-center p-3 bg-white rounded-lg">
            <div className="text-blue-600 font-semibold mb-1">Ongoing</div>
            <div className="text-gray-700">Advanced Techniques</div>
          </div>
        </div>
      </div>
    </div>
  );
}