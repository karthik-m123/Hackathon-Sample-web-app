import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { TouristApp } from './components/TouristApp';
import { Login } from './components/Login';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { LanguageSwitcher } from './components/LanguageSwitcher';

export type UserRole = 'tourist' | 'police' | 'tourism_dept' | null;

function AppContent() {
  const [currentUser, setCurrentUser] = useState<UserRole>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { t } = useLanguage();

  const handleLogin = (role: UserRole) => {
    setCurrentUser(role);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 font-govt">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              {/* Government Emblem & Branding */}
              <div className="flex items-center space-x-3">
                <div>
                  <h1 className="govt-heading-sm text-govt-deep-blue-600">
                    {t('welcomeToSafety')}
                  </h1>
                  <p className="govt-body-sm text-govt-saffron-600 font-medium">
                    {t('govtOfIndia')}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              {/* Language Switcher */}
              <LanguageSwitcher variant="header" />
              
              {/* System Status Indicator */}
              <div className="govt-status-indicator">
                <div className="govt-status-dot-active"></div>
                <span className="govt-body-sm font-medium text-govt-safety-green-600">
                  {t('systemOperational')}
                </span>
              </div>
              
              {/* User Role Badge */}
              <div className="flex items-center space-x-3">
                {currentUser === 'tourist' && (
                  <div className="flex items-center space-x-2 bg-govt-deep-blue-50 px-3 py-2 rounded-lg">
                    <span className="govt-body-sm font-semibold text-govt-deep-blue-600">
                      {t('touristPortal')}
                    </span>
                  </div>
                )}
                
                {(currentUser === 'police' || currentUser === 'tourism_dept') && (
                  <div className="flex items-center space-x-2 bg-govt-saffron-50 px-3 py-2 rounded-lg">
                    <span className="govt-body-sm font-semibold text-govt-saffron-600">
                      {currentUser === 'police' 
                        ? t('policeControl')
                        : t('tourismAdmin')
                      }
                    </span>
                  </div>
                )}
              </div>
              
              {/* Switch View Button */}
              <button
                onClick={handleLogout}
                className="govt-button-secondary text-sm"
              >
                {t('switchPortal')}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Application Content */}
      <main className="bg-gray-50">
        {currentUser === 'tourist' ? (
          <TouristApp />
        ) : (
          <Dashboard userRole={currentUser} />
        )}
      </main>
      
      {/* Government Footer */}
      <footer className="bg-govt-deep-blue-600 text-white py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <span className="govt-body-sm text-blue-100">
                {t('govtFooter')}
              </span>
              <span className="govt-body-sm text-blue-200">
                {t('emergencyHelpline')}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="govt-status-dot-active"></div>
              <span className="govt-body-sm text-govt-safety-green-300">
                {t('secureConnection')}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;