import { useState, useEffect } from 'react';
import { UserRole } from '../App';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MapView } from './MapView';
import { AlertsPanel } from './AlertsPanel';
import StatsOverview from './StatsOverview';
import { TouristList } from './TouristList';
import { AIInsights } from './AIInsights';
import { EmergencyResponse } from './EmergencyResponse';
import { AnalyticsPanel } from './AnalyticsPanel';

interface DashboardProps {
  userRole: UserRole;
}

interface DashboardStats {
  totalTourists: number;
  activeAlerts: number;
  safeZoneTourists: number;
  riskZoneTourists: number;
  emergencyResponse: number;
}

export function Dashboard({ userRole }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const { t } = useLanguage();
  const [stats, setStats] = useState<DashboardStats>({
    totalTourists: 1247,
    activeAlerts: 12,
    safeZoneTourists: 1189,
    riskZoneTourists: 58,
    emergencyResponse: 3
  });

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        totalTourists: prev.totalTourists + Math.floor(Math.random() * 3) - 1,
        activeAlerts: Math.max(0, prev.activeAlerts + Math.floor(Math.random() * 3) - 1),
        safeZoneTourists: prev.safeZoneTourists + Math.floor(Math.random() * 5) - 2,
        riskZoneTourists: Math.max(0, prev.riskZoneTourists + Math.floor(Math.random() * 3) - 1)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const tabs = [
    { id: 'overview', name: t('dashboard') },
    { id: 'map', name: t('liveMap') },
    { id: 'alerts', name: t('activeAlerts'), badge: stats.activeAlerts },
    { id: 'tourists', name: t('touristMonitor') },
    { id: 'ai-insights', name: t('aiAnalytics') },
    { id: 'emergency', name: t('emergencyCenter') },
    { id: 'analytics', name: t('reports') }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <StatsOverview userRole={userRole} />;
      case 'map':
        return <MapView />;
      case 'alerts':
        return <AlertsPanel userRole={userRole} />;
      case 'tourists':
        return <TouristList userRole={userRole} />;
      case 'ai-insights':
        return <AIInsights />;
      case 'emergency':
        return <EmergencyResponse userRole={userRole} />;
      case 'analytics':
        return <AnalyticsPanel userRole={userRole} />;
      default:
        return <StatsOverview userRole={userRole} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 font-govt">
      {/* Professional Government Sidebar */}
      <div className="w-80 bg-white shadow-lg border-r border-gray-200 flex flex-col">
        {/* Enhanced Header */}
        <div className="p-6 bg-gradient-to-r from-govt-deep-blue-600 to-govt-deep-blue-700 text-white">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-md">
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-govt-saffron-500 rounded-full flex items-center justify-center">
              </div>
            </div>
            <div>
              <h2 className="font-bold text-xl">{t('controlCenter')}</h2>
              <p className="text-blue-200 text-sm font-medium opacity-90">
                {userRole === 'police' ? 'Police Command Center' : 'Tourism Administration'}
              </p>
            </div>
          </div>
        </div>
        
        {/* Enhanced Navigation */}
        <nav className="flex-1 mt-4 px-3">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between px-4 py-3 mb-1 text-left transition-all duration-200 rounded-lg group ${
                  isActive 
                    ? 'bg-govt-deep-blue-50 text-govt-deep-blue-700 border-l-4 border-govt-deep-blue-600 shadow-sm' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className={`font-medium transition-colors ${
                    isActive ? 'text-govt-deep-blue-700' : 'text-gray-700 group-hover:text-gray-800'
                  }`}>
                    {tab.name}
                  </span>
                </div>
                {tab.badge && tab.badge > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full min-w-[20px] text-center">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Language Switcher */}
        <div className="mt-6 px-6 border-t pt-4 pb-6">
          <LanguageSwitcher variant="sidebar" />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden bg-gray-50">
        <div className="h-full overflow-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}