import React, { useState, useEffect } from 'react';
import { UserRole } from '../App';
import { 
  AlertTriangle, 
  Shield, 
  Activity,
  TrendingUp,
  MapPin,
  Clock,
  Power,
  CheckCircle,
  Eye,
  Radio,
  Database,
  Wifi,
  Users
} from 'lucide-react';

interface DashboardStats {
  totalTourists: number;
  activeAlerts: number;
  safeZoneTourists: number;
  riskZoneTourists: number;
  emergencyResponse: number;
  patrolUnits: number;
  responseTime: number;
}

interface StatsOverviewProps {
  userRole: UserRole;
}

const StatsOverview: React.FC<StatsOverviewProps> = ({ userRole }) => {
  const [stats, setStats] = useState<DashboardStats>({
    totalTourists: 1247,
    activeAlerts: 8,
    safeZoneTourists: 1189,
    riskZoneTourists: 58,
    emergencyResponse: 2,
    patrolUnits: 15,
    responseTime: 2.3
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        totalTourists: prev.totalTourists + Math.floor(Math.random() * 3) - 1,
        activeAlerts: Math.max(0, prev.activeAlerts + Math.floor(Math.random() * 3) - 1),
        safeZoneTourists: Math.max(0, prev.safeZoneTourists + Math.floor(Math.random() * 5) - 2),
        riskZoneTourists: Math.max(0, prev.riskZoneTourists + Math.floor(Math.random() * 3) - 1),
        responseTime: Math.max(1.0, prev.responseTime + (Math.random() - 0.5) * 0.5)
      }));
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const currentTime = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour12: true,
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="p-6 space-y-6 bg-gray-50">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-govt-deep-blue-600 mb-2">
              {userRole === 'police' ? 'Police Control Center' : 'Tourism Department Dashboard'}
            </h1>
            <p className="text-gray-600 text-lg">
              Northeast India Tourist Safety Monitoring System
            </p>
            <div className="flex items-center space-x-4 mt-3">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-green-600">System Operational</span>
              </div>
              <div className="text-sm text-gray-500">
                Last Updated: {currentTime} IST
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="bg-govt-gradient-primary p-4 rounded-lg text-white">
              <div className="text-2xl font-bold">{stats.totalTourists.toLocaleString()}</div>
              <div className="text-sm opacity-90">Tourists Monitored</div>
            </div>
          </div>
        </div>
      </div>
      {/* Real-time Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Active Alerts Card */}
        <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="bg-red-50 p-3 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-red-600">{stats.activeAlerts}</div>
              <div className="text-xs text-gray-500">Active Alerts</div>
            </div>
          </div>
          <div className="text-sm text-gray-600">Priority incidents requiring attention</div>
          <div className="mt-3 flex items-center space-x-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div 
                className="bg-red-500 h-2 rounded-full transition-all" 
                style={{ width: `${Math.min(100, (stats.activeAlerts / 20) * 100)}%` }}
              ></div>
            </div>
            <span className="text-xs text-red-600 font-medium">
              {stats.activeAlerts > 10 ? 'High' : stats.activeAlerts > 5 ? 'Medium' : 'Low'}
            </span>
          </div>
        </div>

        {/* Safe Zone Tourists */}
        <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="bg-green-50 p-3 rounded-lg">
              <Shield className="h-6 w-6 text-green-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">{stats.safeZoneTourists.toLocaleString()}</div>
              <div className="text-xs text-gray-500">Safe Zone</div>
            </div>
          </div>
          <div className="text-sm text-gray-600">Tourists in verified safe areas</div>
          <div className="mt-3 flex items-center space-x-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span className="text-sm font-medium text-green-600">
              {((stats.safeZoneTourists / stats.totalTourists) * 100).toFixed(1)}% Coverage
            </span>
          </div>
        </div>

        {/* Risk Zone Monitoring */}
        <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="bg-amber-50 p-3 rounded-lg">
              <Activity className="h-6 w-6 text-amber-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-amber-600">{stats.riskZoneTourists}</div>
              <div className="text-xs text-gray-500">Risk Zone</div>
            </div>
          </div>
          <div className="text-sm text-gray-600">Enhanced monitoring areas</div>
          <div className="mt-3 flex items-center space-x-2">
            <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-amber-600">Under Surveillance</span>
          </div>
        </div>

        {/* Emergency Response */}
        <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="bg-blue-50 p-3 rounded-lg">
              <Power className="h-6 w-6 text-blue-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">{stats.responseTime.toFixed(1)}m</div>
              <div className="text-xs text-gray-500">Avg Response</div>
            </div>
          </div>
          <div className="text-sm text-gray-600">Emergency response time</div>
          <div className="mt-3 flex items-center space-x-2">
            <Clock className="h-4 w-4 text-blue-500" />
            <span className="text-sm font-medium text-blue-600">
              {stats.responseTime < 3 ? 'Excellent' : stats.responseTime < 5 ? 'Good' : 'Needs Improvement'}
            </span>
          </div>
        </div>
      </div>

      {/* Operational Status and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Performance Dashboard */}
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-govt-deep-blue-600">System Performance</h3>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-green-600">All Systems Operational</span>
            </div>
          </div>
          
          <div className="space-y-5">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Database className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-green-800">Database Sync</p>
                  <p className="text-sm text-green-600">Last sync: 30 seconds ago</p>
                </div>
              </div>
              <span className="text-green-600 font-semibold">99.9%</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Wifi className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-blue-800">Network Status</p>
                  <p className="text-sm text-blue-600">Emergency network active</p>
                </div>
              </div>
              <span className="text-blue-600 font-semibold">Stable</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Radio className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-purple-800">Communication</p>
                  <p className="text-sm text-purple-600">All units connected</p>
                </div>
              </div>
              <span className="text-purple-600 font-semibold">15/15</span>
            </div>

            {userRole === 'police' && (
              <div className="flex items-center justify-between p-4 bg-amber-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-amber-100 p-2 rounded-lg">
                    <Eye className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-medium text-amber-800">Patrol Units</p>
                    <p className="text-sm text-amber-600">Active in field</p>
                  </div>
                </div>
                <span className="text-amber-600 font-semibold">{stats.patrolUnits}</span>
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity Feed */}
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-govt-deep-blue-600">Recent Activity</h3>
            <Clock className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-4 p-3 bg-green-50 rounded-lg">
              <div className="bg-green-100 p-2 rounded-full mt-1">
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-green-800">Tourist Group Check-in Completed</p>
                <p className="text-sm text-green-600">Kaziranga National Park - 15 tourists</p>
                <p className="text-xs text-green-500 mt-1">2 minutes ago</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4 p-3 bg-blue-50 rounded-lg">
              <div className="bg-blue-100 p-2 rounded-full mt-1">
                <MapPin className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-blue-800">Location Update Received</p>
                <p className="text-sm text-blue-600">GPS coordinates verified for 247 tourists</p>
                <p className="text-xs text-blue-500 mt-1">5 minutes ago</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4 p-3 bg-amber-50 rounded-lg">
              <div className="bg-amber-100 p-2 rounded-full mt-1">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-amber-800">Weather Advisory Issued</p>
                <p className="text-sm text-amber-600">Heavy rainfall warning for eastern zones</p>
                <p className="text-xs text-amber-500 mt-1">15 minutes ago</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
              <div className="bg-gray-100 p-2 rounded-full mt-1">
                <Users className="h-4 w-4 text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">Patrol Report Submitted</p>
                <p className="text-sm text-gray-600">Unit-7 completed evening patrol route</p>
                <p className="text-xs text-gray-500 mt-1">45 minutes ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Comprehensive Zone Overview */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-govt-deep-blue-600">Tourist Zone Status Overview</h3>
          <TrendingUp className="h-6 w-6 text-green-600" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          {/* Safe Zones */}
          <div className="text-center bg-green-50 p-6 rounded-lg">
            <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Shield className="h-10 w-10 text-green-600" />
            </div>
            <h4 className="text-lg font-bold text-green-800 mb-2">Secure Areas</h4>
            <p className="text-sm text-green-600 mb-3">Well-monitored tourist destinations</p>
            <div className="text-3xl font-bold text-green-600 mb-1">{stats.safeZoneTourists}</div>
            <div className="text-sm text-green-500">Currently Safe</div>
            <div className="mt-4 bg-green-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full" 
                style={{ width: `${(stats.safeZoneTourists / stats.totalTourists) * 100}%` }}
              ></div>
            </div>
          </div>
          
          {/* Monitoring Zones */}
          <div className="text-center bg-amber-50 p-6 rounded-lg">
            <div className="bg-amber-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Activity className="h-10 w-10 text-amber-600" />
            </div>
            <h4 className="text-lg font-bold text-amber-800 mb-2">Enhanced Monitoring</h4>
            <p className="text-sm text-amber-600 mb-3">Areas requiring additional surveillance</p>
            <div className="text-3xl font-bold text-amber-600 mb-1">{stats.riskZoneTourists}</div>
            <div className="text-sm text-amber-500">Under Watch</div>
            <div className="mt-4 bg-amber-200 rounded-full h-2">
              <div 
                className="bg-amber-500 h-2 rounded-full" 
                style={{ width: `${(stats.riskZoneTourists / stats.totalTourists) * 100}%` }}
              ></div>
            </div>
          </div>
          
          {/* Emergency Response */}
          <div className="text-center bg-blue-50 p-6 rounded-lg">
            <div className="bg-blue-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Power className="h-10 w-10 text-blue-600" />
            </div>
            <h4 className="text-lg font-bold text-blue-800 mb-2">Emergency Response</h4>
            <p className="text-sm text-blue-600 mb-3">Active intervention protocols</p>
            <div className="text-3xl font-bold text-blue-600 mb-1">{stats.emergencyResponse}</div>
            <div className="text-sm text-blue-500">Active Cases</div>
            <div className="mt-4 bg-blue-200 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full" 
                style={{ width: `${Math.min(100, (stats.emergencyResponse / 10) * 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Key Performance Indicators */}
        <div className="border-t pt-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Key Performance Indicators</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800">{((stats.safeZoneTourists / stats.totalTourists) * 100).toFixed(1)}%</div>
              <div className="text-sm text-gray-600">Safety Coverage</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800">{stats.responseTime.toFixed(1)}m</div>
              <div className="text-sm text-gray-600">Avg Response Time</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800">{userRole === 'police' ? stats.patrolUnits : '24/7'}</div>
              <div className="text-sm text-gray-600">{userRole === 'police' ? 'Active Patrols' : 'Monitoring'}</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-gray-800">99.2%</div>
              <div className="text-sm text-gray-600">System Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatsOverview;