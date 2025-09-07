import { UserRole } from '../App';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface LoginProps {
  onLogin: (role: UserRole) => void;
}

export function Login({ onLogin }: LoginProps) {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-govt-deep-blue-900 via-govt-deep-blue-800 to-govt-deep-blue-900 flex items-center justify-center p-4 font-govt">
      {/* Language Switcher in top-right corner */}
      <div className="absolute top-6 right-6 z-10">
        <LanguageSwitcher variant="header" />
      </div>
      
      <div className="max-w-5xl w-full">
        {/* Government Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="text-left">
              <h1 className="text-5xl font-bold text-white mb-2">
                {t('welcomeToSafety')}
              </h1>
              <p className="text-2xl text-govt-saffron-300 font-semibold">
                {t('digitalIndiaInitiative')}
              </p>
              <p className="text-lg text-blue-200 mt-1">
                {t('govtOfIndia')}
              </p>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 max-w-3xl mx-auto">
            <p className="text-lg text-blue-100 leading-relaxed">
              {t('systemDescription')}
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Tourist Portal */}
          <div className="govt-card bg-white p-8 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
            <div className="text-center mb-8">
              <h2 className="govt-heading-lg text-govt-deep-blue-600 mb-3">{t('touristPortalTitle')}</h2>
              <p className="govt-body-lg text-gray-600 mb-4">
                {t('touristPortalSubtitle')}
              </p>
            </div>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-3 h-3 bg-govt-deep-blue-500 rounded-full mt-1"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{t('digitalIdentityTitle')}</h4>
                  <p className="text-xs text-gray-600">{t('digitalIdentityDesc')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-3 h-3 bg-govt-safety-green-500 rounded-full mt-1"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{t('realtimeScoringTitle')}</h4>
                  <p className="text-xs text-gray-600">{t('realtimeScoringDesc')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-3 h-3 bg-alert-emergency rounded-full mt-1"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{t('emergencySystemTitle')}</h4>
                  <p className="text-xs text-gray-600">{t('emergencySystemDesc')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-3 h-3 bg-govt-saffron-500 rounded-full mt-1"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{t('multilingualTitle')}</h4>
                  <p className="text-xs text-gray-600">{t('multilingualDesc')}</p>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => onLogin('tourist')}
              className="w-full govt-button-success py-4 text-base flex items-center justify-center space-x-3"
            >
              <span>{t('enterTouristPortal')}</span>
            </button>
          </div>

          {/* Government Control Center */}
          <div className="govt-card bg-white p-8 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
            <div className="text-center mb-8">
              <h2 className="govt-heading-lg text-govt-deep-blue-600 mb-3">{t('controlCenterTitle')}</h2>
              <p className="govt-body-lg text-gray-600 mb-4">
                {t('controlCenterSubtitle')}
              </p>
            </div>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-3 h-3 bg-alert-emergency rounded-full mt-1"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{t('aiAnomalyDetection')}</h4>
                  <p className="text-xs text-gray-600">{t('mlThreatId')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-3 h-3 bg-govt-deep-blue-500 rounded-full mt-1"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{t('liveHeatMaps')}</h4>
                  <p className="text-xs text-gray-600">{t('realtimeTouristDist')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-3 h-3 bg-govt-saffron-500 rounded-full mt-1"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{t('automatedEFIR')}</h4>
                  <p className="text-xs text-gray-600">{t('digitalDoc')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-3 h-3 bg-govt-safety-green-500 rounded-full mt-1"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{t('resourceOptimization')}</h4>
                  <p className="text-xs text-gray-600">{t('predictiveAnalytics')}</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={() => onLogin('police')}
                className="w-full govt-button-primary py-4 text-base flex items-center justify-center space-x-3"
              >
                <span>{t('policeControlDashboard')}</span>
              </button>
              <button
                onClick={() => onLogin('tourism_dept')}
                className="w-full govt-button-secondary py-4 text-base flex items-center justify-center space-x-3"
              >
                <span>{t('tourismAdministration')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Government Footer */}
        <div className="text-center mt-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div className="flex items-center justify-center space-x-6 mb-4">
              <div className="flex items-center space-x-2">
                <div className="govt-status-dot-active"></div>
                <span className="govt-body-sm text-govt-safety-green-300 font-medium">
                  Secure Government Infrastructure
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="govt-status-dot-active"></div>
                <span className="govt-body-sm text-blue-200 font-medium">
                  24/7 Emergency Response
                </span>
              </div>
            </div>
            <p className="govt-body-sm text-blue-200">
              {t('poweredByAI')}
            </p>
            <p className="govt-caption text-blue-300 mt-2">
              {t('ministryFooter')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}