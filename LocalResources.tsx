import React, { useState, useEffect } from 'react';
import { MapPin, ArrowLeft, Navigation, Phone, Clock, Star, AlertCircle } from 'lucide-react';

interface LocalResourcesProps {
  onBack: () => void;
}

interface NearbyPsychologist {
  id: string;
  name: string;
  specialty: string;
  distance: string;
  rating: number;
  phone: string;
  address: string;
  availability: string;
  image: string;
}

const mockNearbyPsychologists: NearbyPsychologist[] = [
  {
    id: '1',
    name: 'Dr. Priya Sharma',
    specialty: 'Clinical Psychology',
    distance: '0.8 km',
    rating: 4.8,
    phone: '+91-9876543210',
    address: 'Mind Wellness Center, Sector 15, Gurgaon',
    availability: 'Available Today',
    image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '2',
    name: 'Dr. Rajesh Kumar',
    specialty: 'Psychiatrist',
    distance: '1.2 km',
    rating: 4.9,
    phone: '+91-9876543211',
    address: 'Apollo Hospital, Mental Health Wing',
    availability: 'Next Available: Tomorrow 2PM',
    image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '3',
    name: 'Dr. Meera Patel',
    specialty: 'Child & Adolescent Psychology',
    distance: '2.1 km',
    rating: 4.7,
    phone: '+91-9876543212',
    address: 'Fortis Healthcare, Psychology Department',
    availability: 'Available Today',
    image: 'https://images.pexels.com/photos/5327647/pexels-photo-5327647.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export default function LocalResources({ onBack }: LocalResourcesProps) {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState<string>('');
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [nearbyPsychologists, setNearbyPsychologists] = useState<NearbyPsychologist[]>([]);

  const requestLocation = () => {
    setIsLoadingLocation(true);
    setLocationError('');

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by this browser');
      setIsLoadingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setIsLoadingLocation(false);
        // Simulate loading nearby psychologists
        setTimeout(() => {
          setNearbyPsychologists(mockNearbyPsychologists);
        }, 1000);
      },
      (error) => {
        setLocationError('Unable to retrieve your location. Please enable location services.');
        setIsLoadingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000
      }
    );
  };

  const handleBookAppointment = (psychologist: NearbyPsychologist) => {
    // Simulate booking process
    alert(`Booking appointment with ${psychologist.name}. You would be redirected to their booking system.`);
  };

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
          <span>Back</span>
        </button>
        <h2 className="text-2xl font-bold text-gray-900">Local Mental Health Resources</h2>
        <div></div>
      </div>

      {!location && !locationError && (
        <div className="text-center py-12">
          <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Find Nearby Mental Health Professionals</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Allow location access to discover qualified psychologists and mental health services in your area
          </p>
          <button
            onClick={requestLocation}
            disabled={isLoadingLocation}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2 mx-auto disabled:opacity-50"
          >
            <Navigation size={20} />
            <span>{isLoadingLocation ? 'Getting Location...' : 'Enable Location Services'}</span>
          </button>
        </div>
      )}

      {locationError && (
        <div className="text-center py-12">
          <AlertCircle className="w-16 h-16 text-red-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Location Access Required</h3>
          <p className="text-red-600 mb-6">{locationError}</p>
          <button
            onClick={requestLocation}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
          >
            Try Again
          </button>
        </div>
      )}

      {location && nearbyPsychologists.length > 0 && (
        <div>
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
            <div className="flex items-center space-x-2 mb-2">
              <MapPin className="w-5 h-5 text-green-600" />
              <span className="font-semibold text-green-900">Location Found</span>
            </div>
            <p className="text-sm text-green-800">
              Found {nearbyPsychologists.length} mental health professionals near you
            </p>
          </div>

          <div className="space-y-4">
            {nearbyPsychologists.map((psychologist) => (
              <div
                key={psychologist.id}
                className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all duration-200"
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
                        <p className="text-sm text-gray-600">{psychologist.specialty}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1 mb-1">
                          <Star size={14} className="text-yellow-400 fill-current" />
                          <span className="text-sm font-medium text-gray-700">{psychologist.rating}</span>
                        </div>
                        <span className="text-sm text-blue-600 font-medium">{psychologist.distance} away</span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MapPin size={14} />
                        <span>{psychologist.address}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Clock size={14} />
                        <span className={psychologist.availability.includes('Available Today') ? 'text-green-600 font-medium' : ''}>
                          {psychologist.availability}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Phone size={14} />
                        <span>{psychologist.phone}</span>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleBookAppointment(psychologist)}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 text-sm"
                      >
                        Book Appointment
                      </button>
                      <button
                        onClick={() => handleCall(psychologist.phone)}
                        className="bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors text-sm flex items-center space-x-1"
                      >
                        <Phone size={14} />
                        <span>Call</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-xl">
            <h4 className="font-semibold text-blue-900 mb-2">Booking Tips</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Call ahead to confirm availability and insurance coverage</li>
              <li>• Prepare a list of questions about their approach and experience</li>
              <li>• Ask about initial consultation fees and session costs</li>
              <li>• Inquire about emergency contact procedures</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}