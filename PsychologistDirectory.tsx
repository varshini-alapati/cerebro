import React, { useState } from 'react';
import { Phone, Mail, MapPin, Star, Clock, Award, ArrowLeft, Filter, Search } from 'lucide-react';

interface Psychologist {
  id: string;
  name: string;
  title: string;
  specialties: string[];
  rating: number;
  reviewCount: number;
  phone: string;
  email: string;
  location: string;
  availability: string;
  experience: string;
  approach: string;
  languages: string[];
  acceptsInsurance: boolean;
  telehealth: boolean;
  image: string;
  bio: string;
}

const psychologists: Psychologist[] = [
  {
    id: '1',
    name: 'Dr. Sarah Chen',
    title: 'Licensed Clinical Psychologist',
    specialties: ['Anxiety Disorders', 'Depression', 'Teen Counseling', 'CBT'],
    rating: 4.9,
    reviewCount: 127,
    phone: '(555) 123-4567',
    email: 'dr.chen@mindwellness.com',
    location: 'Downtown Medical Center, Suite 402',
    availability: 'Mon-Fri 9AM-6PM',
    experience: '12 years',
    approach: 'Cognitive Behavioral Therapy with mindfulness integration',
    languages: ['English', 'Mandarin'],
    acceptsInsurance: true,
    telehealth: true,
    image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Dr. Chen specializes in working with adolescents and young adults, helping them navigate anxiety, depression, and life transitions with evidence-based therapeutic approaches.'
  },
  {
    id: '2',
    name: 'Dr. Michael Rodriguez',
    title: 'Licensed Marriage & Family Therapist',
    specialties: ['Family Therapy', 'Trauma Recovery', 'PTSD', 'Youth Counseling'],
    rating: 4.8,
    reviewCount: 89,
    phone: '(555) 234-5678',
    email: 'mrodriguez@familyhealing.org',
    location: 'Wellness Center, Building B',
    availability: 'Tue-Sat 10AM-7PM',
    experience: '15 years',
    approach: 'Trauma-informed care with family systems therapy',
    languages: ['English', 'Spanish'],
    acceptsInsurance: true,
    telehealth: true,
    image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Dr. Rodriguez has extensive experience helping families and individuals heal from trauma, with a special focus on culturally sensitive approaches for diverse communities.'
  },
  {
    id: '3',
    name: 'Dr. Emily Johnson',
    title: 'Licensed Professional Counselor',
    specialties: ['Eating Disorders', 'Body Image', 'Self-Esteem', 'Group Therapy'],
    rating: 4.9,
    reviewCount: 156,
    phone: '(555) 345-6789',
    email: 'ejohnson@bodypositive.care',
    location: 'Holistic Health Plaza, Floor 3',
    availability: 'Mon-Thu 8AM-5PM',
    experience: '10 years',
    approach: 'Body-positive therapy with acceptance and commitment therapy',
    languages: ['English'],
    acceptsInsurance: true,
    telehealth: false,
    image: 'https://images.pexels.com/photos/5327647/pexels-photo-5327647.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Dr. Johnson is passionate about helping young people develop a healthy relationship with their bodies and build lasting self-confidence through evidence-based therapeutic interventions.'
  },
  {
    id: '4',
    name: 'Dr. James Park',
    title: 'Licensed Clinical Social Worker',
    specialties: ['ADHD', 'Learning Disabilities', 'Social Skills', 'Behavioral Issues'],
    rating: 4.7,
    reviewCount: 94,
    phone: '(555) 456-7890',
    email: 'jpark@neurodivergent.support',
    location: 'Learning & Development Center',
    availability: 'Mon-Fri 9AM-4PM',
    experience: '8 years',
    approach: 'Strengths-based therapy with behavioral interventions',
    languages: ['English', 'Korean'],
    acceptsInsurance: true,
    telehealth: true,
    image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Dr. Park specializes in supporting neurodivergent youth, helping them understand their unique strengths and develop effective coping strategies for academic and social success.'
  },
  {
    id: '5',
    name: 'Dr. Lisa Thompson',
    title: 'Licensed Psychologist',
    specialties: ['Substance Abuse', 'Addiction Recovery', 'Dual Diagnosis', 'Crisis Intervention'],
    rating: 4.8,
    reviewCount: 112,
    phone: '(555) 567-8901',
    email: 'lthompson@recovery.wellness',
    location: 'Recovery & Wellness Institute',
    availability: 'Mon-Sat 7AM-8PM',
    experience: '18 years',
    approach: 'Integrated treatment with motivational interviewing',
    languages: ['English'],
    acceptsInsurance: true,
    telehealth: true,
    image: 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Dr. Thompson has dedicated her career to helping young people overcome addiction and co-occurring mental health challenges through compassionate, evidence-based treatment approaches.'
  },
  {
    id: '6',
    name: 'Dr. Amanda Foster',
    title: 'Licensed Clinical Psychologist',
    specialties: ['LGBTQ+ Support', 'Identity Issues', 'Social Anxiety', 'Peer Relationships'],
    rating: 4.9,
    reviewCount: 203,
    phone: '(555) 678-9012',
    email: 'afoster@inclusive.therapy',
    location: 'Rainbow Wellness Center',
    availability: 'Tue-Sat 11AM-8PM',
    experience: '11 years',
    approach: 'Affirmative therapy with intersectional awareness',
    languages: ['English'],
    acceptsInsurance: true,
    telehealth: true,
    image: 'https://images.pexels.com/photos/5327653/pexels-photo-5327653.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Dr. Foster creates a safe, affirming space for LGBTQ+ youth and allies, specializing in identity exploration, coming out support, and building resilience in diverse communities.'
  }
];

interface PsychologistDirectoryProps {
  onBack: () => void;
}

export default function PsychologistDirectory({ onBack }: PsychologistDirectoryProps) {
  const [selectedPsychologist, setSelectedPsychologist] = useState<Psychologist | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpecialty, setFilterSpecialty] = useState('');

  const allSpecialties = Array.from(
    new Set(psychologists.flatMap(p => p.specialties))
  ).sort();

  const filteredPsychologists = psychologists.filter(psychologist => {
    const matchesSearch = psychologist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         psychologist.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = !filterSpecialty || psychologist.specialties.includes(filterSpecialty);
    return matchesSearch && matchesFilter;
  });

  if (selectedPsychologist) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <button
          onClick={() => setSelectedPsychologist(null)}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Directory</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <img
              src={selectedPsychologist.image}
              alt={selectedPsychologist.name}
              className="w-full h-64 object-cover rounded-xl mb-4"
            />
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{selectedPsychologist.name}</h2>
              <p className="text-gray-600 mb-3">{selectedPsychologist.title}</p>
              <div className="flex items-center justify-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.floor(selectedPsychologist.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                  />
                ))}
                <span className="text-sm text-gray-600 ml-2">
                  {selectedPsychologist.rating} ({selectedPsychologist.reviewCount} reviews)
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">About</h3>
              <p className="text-gray-700 leading-relaxed">{selectedPsychologist.bio}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Contact Information</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-medium text-gray-900">{selectedPsychologist.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium text-gray-900">{selectedPsychologist.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-medium text-gray-900">{selectedPsychologist.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-500">Availability</p>
                      <p className="font-medium text-gray-900">{selectedPsychologist.availability}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Professional Details</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Experience</p>
                    <p className="font-medium text-gray-900">{selectedPsychologist.experience}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Therapeutic Approach</p>
                    <p className="font-medium text-gray-900">{selectedPsychologist.approach}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Languages</p>
                    <p className="font-medium text-gray-900">{selectedPsychologist.languages.join(', ')}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${selectedPsychologist.acceptsInsurance ? 'bg-green-400' : 'bg-red-400'}`}></div>
                      <span className="text-sm text-gray-700">Insurance Accepted</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${selectedPsychologist.telehealth ? 'bg-green-400' : 'bg-red-400'}`}></div>
                      <span className="text-sm text-gray-700">Telehealth Available</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Specialties</h4>
              <div className="flex flex-wrap gap-2">
                {selectedPsychologist.specialties.map((specialty, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 text-sm rounded-full"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex space-x-4">
              <button className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105">
                Book Appointment
              </button>
              <button className="flex-1 bg-white border border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
                Send Message
              </button>
            </div>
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
          <span>Back to Support</span>
        </button>
        <h2 className="text-2xl font-bold text-gray-900">Find a Mental Health Professional</h2>
        <div></div>
      </div>

      {/* Search and Filter */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search by name or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <select
            value={filterSpecialty}
            onChange={(e) => setFilterSpecialty(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors appearance-none bg-white"
          >
            <option value="">All Specialties</option>
            {allSpecialties.map((specialty) => (
              <option key={specialty} value={specialty}>{specialty}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          Showing {filteredPsychologists.length} of {psychologists.length} mental health professionals
        </p>
      </div>

      {/* Psychologist Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPsychologists.map((psychologist) => (
          <div
            key={psychologist.id}
            className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all duration-200 cursor-pointer hover:border-blue-300"
            onClick={() => setSelectedPsychologist(psychologist)}
          >
            <div className="flex items-start space-x-4">
              <img
                src={psychologist.image}
                alt={psychologist.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{psychologist.name}</h3>
                    <p className="text-sm text-gray-600">{psychologist.title}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star size={14} className="text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-700">{psychologist.rating}</span>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="flex flex-wrap gap-1 mb-2">
                    {psychologist.specialties.slice(0, 3).map((specialty, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                    {psychologist.specialties.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        +{psychologist.specialties.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-1 text-xs text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Phone size={12} />
                    <span>{psychologist.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin size={12} />
                    <span>{psychologist.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock size={12} />
                    <span>{psychologist.availability}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mt-3">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${psychologist.acceptsInsurance ? 'bg-green-400' : 'bg-red-400'}`}></div>
                    <span className="text-xs text-gray-600">Insurance</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${psychologist.telehealth ? 'bg-green-400' : 'bg-red-400'}`}></div>
                    <span className="text-xs text-gray-600">Telehealth</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award size={12} className="text-gray-400" />
                    <span className="text-xs text-gray-600">{psychologist.experience} exp.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPsychologists.length === 0 && (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Results Found</h3>
          <p className="text-gray-600">Try adjusting your search terms or filters</p>
        </div>
      )}

      <div className="mt-6 p-4 bg-blue-50 rounded-xl">
        <h4 className="font-semibold text-blue-900 mb-2">Need Help Choosing?</h4>
        <p className="text-sm text-blue-800 mb-3">
          Finding the right therapist is important. Consider these factors when making your choice:
        </p>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Specialties that match your specific needs</li>
          <li>• Availability that fits your schedule</li>
          <li>• Insurance coverage and payment options</li>
          <li>• Preference for in-person vs. telehealth sessions</li>
          <li>• Cultural background and language preferences</li>
        </ul>
      </div>
    </div>
  );
}