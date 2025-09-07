import { useState, useEffect } from 'react';
import { Shield, MapPin, AlertCircle, Navigation, Heart, Phone, Clock, Globe, Star, Wifi, Battery, Signal, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface SafetyScore {
  overall: number;
  location: number;
  time: number;
  behavior: number;
  environmental: number;
}

interface EmergencyContact {
  name: string;
  relation: string;
  phone: string;
}

export function TouristApp() {
  const { t, currentLanguage } = useLanguage();
  const [isTracking, setIsTracking] = useState(true);
  const [safetyScore, setSafetyScore] = useState<SafetyScore>({
    overall: 87,
    location: 92,
    time: 85,
    behavior: 88,
    environmental: 84
  });
  const [currentLocation] = useState({
    name: t('kazirangaNationalPark'),
    coordinates: t('coordinates'),
    zone: t('touristAreaSafe')
  });
  const [emergencyContacts] = useState<EmergencyContact[]>([
    { 
      name: t('touristHelpline'), 
      relation: t('emergency'), 
      phone: '1363' 
    },
    { 
      name: t('localPolice'), 
      relation: t('police'), 
      phone: '100' 
    },
    { 
      name: t('medicalEmergency'), 
      relation: t('medical'), 
      phone: '108' 
    },
    { 
      name: currentLanguage === 'english' ? 'Rajesh Kumar' : 'राजेश कुमार', 
      relation: t('family'), 
      phone: '+91-98765-43210' 
    }
  ]);

  // Simulate real-time safety score updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSafetyScore(prev => ({
        overall: Math.max(70, Math.min(95, prev.overall + (Math.random() - 0.5) * 3)),
        location: Math.max(75, Math.min(98, prev.location + (Math.random() - 0.5) * 2)),
        time: Math.max(70, Math.min(95, prev.time + (Math.random() - 0.5) * 4)),
        behavior: Math.max(80, Math.min(95, prev.behavior + (Math.random() - 0.5) * 2)),
        environmental: Math.max(65, Math.min(90, prev.environmental + (Math.random() - 0.5) * 5))
      }));
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-govt-safety-green-600';
    if (score >= 70) return 'text-govt-saffron-600';
    return 'text-alert-emergency';
  };

  const getScoreBackground = (score: number) => {
    if (score >= 85) return 'bg-govt-safety-green-50 border-govt-safety-green-200';
    if (score >= 70) return 'bg-govt-saffron-50 border-govt-saffron-200';
    return 'bg-red-50 border-red-200';
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen font-govt">
      {/* Government Header */}
      <div className="govt-gradient-primary px-4 py-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-govt-deep-blue-600" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-govt-saffron-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">IN</span>
              </div>
            </div>
            <div>
              <h1 className="text-lg font-bold">{t('touristPortalTitle')}</h1>
              <p className="text-blue-100 text-sm">{t('govtOfIndia')}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Signal className="w-4 h-4" />
            <Wifi className="w-4 h-4" />
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* Language Selector and Digital ID */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xl font-semibold mb-1">
              {t('welcomeTourist')}
            </p>
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4 text-govt-saffron-300" />
              <p className="text-blue-100 text-sm font-medium">{t('digitalId')}: TID-2024-001247</p>
            </div>
          </div>
          <LanguageSwitcher />
        </div>
      </div>

      {/* Safety Score Dashboard */}
      <div className="p-4">
        <div className={`govt-card ${getScoreBackground(safetyScore.overall)} border-2 p-6 mb-4`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="govt-heading-md text-govt-deep-blue-600">AI {t('safetyScore')}</h2>
            <div className="flex items-center space-x-2">
              <div className="govt-status-dot-active"></div>
              <span className="govt-body-sm font-medium text-govt-safety-green-600">{t('realtimeTracking')}</span>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className={`text-5xl font-bold ${getScoreColor(safetyScore.overall)}`}>
              {Math.round(safetyScore.overall)}
            </div>
            <div className="flex-1">
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                  className="bg-govt-safety-green-500 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${safetyScore.overall}%` }}
                ></div>
              </div>
              <p className="govt-body-sm text-gray-600 mt-2 font-medium">{t('overallSafety')}</p>
            </div>
          </div>
        </div>

        {/* Detailed Safety Metrics */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="govt-card p-4 text-center">
            <div className="flex items-center justify-between mb-2">
              <span className="govt-body-sm text-gray-600 font-medium">{t('location')}</span>
              <span className={`text-xl font-bold ${getScoreColor(safetyScore.location)}`}>
                {Math.round(safetyScore.location)}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  safetyScore.location >= 85 ? 'bg-govt-safety-green-500' : 
                  safetyScore.location >= 70 ? 'bg-govt-saffron-500' : 'bg-red-500'
                }`}
                style={{ width: `${safetyScore.location}%` }}
              ></div>
            </div>
          </div>
          <div className="govt-card p-4 text-center">
            <div className="flex items-center justify-between mb-2">
              <span className="govt-body-sm text-gray-600 font-medium">{t('time')}</span>
              <span className={`text-xl font-bold ${getScoreColor(safetyScore.time)}`}>
                {Math.round(safetyScore.time)}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  safetyScore.time >= 85 ? 'bg-govt-safety-green-500' : 
                  safetyScore.time >= 70 ? 'bg-govt-saffron-500' : 'bg-red-500'
                }`}
                style={{ width: `${safetyScore.time}%` }}
              ></div>
            </div>
          </div>
          <div className="govt-card p-4 text-center">
            <div className="flex items-center justify-between mb-2">
              <span className="govt-body-sm text-gray-600 font-medium">{t('behavior')}</span>
              <span className={`text-xl font-bold ${getScoreColor(safetyScore.behavior)}`}>
                {Math.round(safetyScore.behavior)}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  safetyScore.behavior >= 85 ? 'bg-govt-safety-green-500' : 
                  safetyScore.behavior >= 70 ? 'bg-govt-saffron-500' : 'bg-red-500'
                }`}
                style={{ width: `${safetyScore.behavior}%` }}
              ></div>
            </div>
          </div>
          <div className="govt-card p-4 text-center">
            <div className="flex items-center justify-between mb-2">
              <span className="govt-body-sm text-gray-600 font-medium">{t('environment')}</span>
              <span className={`text-xl font-bold ${getScoreColor(safetyScore.environmental)}`}>
                {Math.round(safetyScore.environmental)}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  safetyScore.environmental >= 85 ? 'bg-govt-safety-green-500' : 
                  safetyScore.environmental >= 70 ? 'bg-govt-saffron-500' : 'bg-red-500'
                }`}
                style={{ width: `${safetyScore.environmental}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Current Location */}
        <div className="govt-card p-4 mb-6 border-l-4 border-govt-safety-green-500">
          <div className="flex items-start space-x-3">
            <MapPin className="w-6 h-6 text-govt-deep-blue-600 mt-1" />
            <div className="flex-1">
              <h3 className="govt-heading-sm text-govt-deep-blue-600">{currentLocation.name}</h3>
              <p className="govt-body-sm text-gray-600 mb-2">{currentLocation.coordinates}</p>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-govt-safety-green-600" />
                <span className="govt-badge-safe">{currentLocation.zone}</span>
              </div>
            </div>
            <button className="text-govt-deep-blue-600 hover:text-govt-deep-blue-700 transition-colors">
              <Navigation className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Emergency Panic Button */}
        <div className="mb-6">
          <button className="w-full govt-button-emergency py-8 px-4 flex items-center justify-center space-x-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-700 opacity-90"></div>
            <div className="relative flex items-center space-x-4">
              <AlertCircle className="w-10 h-10 text-white animate-pulse" />
              <div className="text-left">
                <div className="text-2xl font-bold">{t('emergency')}</div>
                <div className="text-red-100 text-sm font-medium">{t('immediateAssistance')}</div>
              </div>
            </div>
          </button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button 
            onClick={() => setIsTracking(!isTracking)}
            className={`p-4 rounded-lg font-semibold transition-all ${
              isTracking 
                ? 'govt-button-success text-white' 
                : 'govt-button-secondary text-white hover:scale-105'
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <span>{t('tracking')}</span>
              <span>{isTracking ? t('trackingActive') : t('enableTracking')}</span>
            </div>
          </button>
          <button className="govt-button-primary p-4 rounded-lg font-semibold hover:scale-105 transition-all">
            <div className="flex items-center justify-center space-x-2">
              <Heart className="w-5 h-5" />
              <span>{t('healthCheck')}</span>
            </div>
          </button>
        </div>

        {/* Emergency Contacts */}
        <div className="govt-card p-4 border-l-4 border-alert-emergency">
          <h3 className="govt-heading-sm text-govt-deep-blue-600 mb-4">{t('emergencyContacts')}</h3>
          <div className="space-y-3">
            {emergencyContacts.map((contact, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                <div className="flex-1">
                  <p className="font-semibold text-govt-deep-blue-600">{contact.name}</p>
                  <p className="govt-body-sm text-gray-600">{contact.relation}</p>
                </div>
                <button className="govt-button-success p-3 rounded-lg hover:scale-110 transition-all">
                  <Phone className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Government Footer */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-center space-x-6 text-xs text-gray-500">
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{t('lastUpdated')}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Globe className="w-3 h-3" />
              <span>{t('blockchainSecured')}</span>
            </div>
          </div>
          <p className="text-center govt-caption text-gray-400 mt-2">
            {t('govtFooterFull')}
          </p>
        </div>
      </div>
    </div>
  );
}