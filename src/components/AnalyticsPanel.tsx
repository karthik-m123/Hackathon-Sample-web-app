import React from 'react';
import { UserRole } from '../App';
import { 
  BarChart3, 
  TrendingUp, 
  MapPin, 
  Users, 
  Calendar,
  Clock,
  Target,
  AlertTriangle,
  CheckCircle,
  Globe,
  Activity,
  Eye
} from 'lucide-react';

interface AnalyticsPanelProps {
  userRole: UserRole;
}

export function AnalyticsPanel({ userRole }: AnalyticsPanelProps) {
  const monthlyData = [
    { month: 'Jan', tourists: 856, incidents: 12, resolved: 11 },
    { month: 'Feb', tourists: 923, incidents: 8, resolved: 8 },
    { month: 'Mar', tourists: 1124, incidents: 15, resolved: 14 },
    { month: 'Apr', tourists: 1289, incidents: 18, resolved: 16 },
    { month: 'May', tourists: 1456, incidents: 22, resolved: 21 },
    { month: 'Jun', tourists: 1247, incidents: 12, resolved: 12 }
  ];

  const topLocations = [
    { name: 'Kaziranga National Park', visitors: 342, incidents: 3, safetyScore: 94 },
    { name: 'Cherrapunji', visitors: 289, incidents: 8, safetyScore: 76 },
    { name: 'Shillong', visitors: 234, incidents: 2, safetyScore: 96 },
    { name: 'Tawang', visitors: 189, incidents: 5, safetyScore: 82 },
    { name: 'Kohima', visitors: 167, incidents: 1, safetyScore: 98 }
  ];

  const incidentTypes = [
    { type: 'Route Deviation', count: 28, percentage: 42 },
    { type: 'Communication Loss', count: 18, percentage: 27 },
    { type: 'Weather Related', count: 12, percentage: 18 },
    { type: 'Medical Emergency', count: 6, percentage: 9 },
    { type: 'Other', count: 3, percentage: 4 }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-amber-600';
    return 'text-red-600';
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Tourism safety insights and performance metrics for Northeast India</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <BarChart3 className="h-4 w-4" />
            <span>Export Report</span>
          </button>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Calendar className="h-4 w-4" />
            <span>Last 30 days</span>
          </div>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <TrendingUp className="h-5 w-5 text-green-600" />
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-gray-900">7,395</p>
            <p className="text-sm text-gray-600">Total Tourists (6 months)</p>
            <p className="text-sm text-green-600 font-medium">+18.5% from last period</p>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <TrendingUp className="h-5 w-5 text-green-600" />
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-gray-900">98.2%</p>
            <p className="text-sm text-gray-600">Incident Resolution Rate</p>
            <p className="text-sm text-green-600 font-medium">+2.1% improvement</p>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-amber-100 p-3 rounded-full">
              <Clock className="h-6 w-6 text-amber-600" />
            </div>
            <TrendingUp className="h-5 w-5 text-green-600 rotate-180" />
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-gray-900">8.3m</p>
            <p className="text-sm text-gray-600">Avg Response Time</p>
            <p className="text-sm text-green-600 font-medium">-15% faster response</p>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-100 p-3 rounded-full">
              <Target className="h-6 w-6 text-purple-600" />
            </div>
            <TrendingUp className="h-5 w-5 text-green-600" />
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-gray-900">94.7%</p>
            <p className="text-sm text-gray-600">AI Prediction Accuracy</p>
            <p className="text-sm text-green-600 font-medium">+3.2% this month</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Tourism Trends */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Tourism & Safety Trends</h3>
            <p className="text-sm text-gray-600">Monthly tourist volume and incident tracking</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {monthlyData.map((data, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 text-sm font-medium text-gray-700">{data.month}</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-sm font-medium">Tourists: {data.tourists.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${(data.tourists / 1500) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">
                      {data.incidents} incidents
                    </div>
                    <div className="text-xs text-green-600">
                      {data.resolved}/{data.incidents} resolved
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Incident Types Breakdown */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Incident Analysis</h3>
            <p className="text-sm text-gray-600">Breakdown of safety incidents by type</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {incidentTypes.map((incident, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">{incident.type}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">{incident.count}</span>
                      <span className="text-sm font-medium text-gray-900">{incident.percentage}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                      style={{ width: `${incident.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Location Analytics */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Location Performance</h3>
              <p className="text-sm text-gray-600">Safety metrics by tourist destination</p>
            </div>
            <Eye className="h-5 w-5 text-gray-600" />
          </div>
        </div>
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 font-semibold text-gray-900">Location</th>
                  <th className="text-center py-3 font-semibold text-gray-900">Visitors</th>
                  <th className="text-center py-3 font-semibold text-gray-900">Incidents</th>
                  <th className="text-center py-3 font-semibold text-gray-900">Safety Score</th>
                  <th className="text-center py-3 font-semibold text-gray-900">Incident Rate</th>
                </tr>
              </thead>
              <tbody>
                {topLocations.map((location, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-4">
                      <div className="flex items-center space-x-3">
                        <MapPin className="h-4 w-4 text-blue-600" />
                        <span className="font-medium text-gray-900">{location.name}</span>
                      </div>
                    </td>
                    <td className="text-center py-4 font-semibold">
                      {location.visitors.toLocaleString()}
                    </td>
                    <td className="text-center py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        location.incidents <= 2 ? 'bg-green-100 text-green-700' :
                        location.incidents <= 5 ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {location.incidents}
                      </span>
                    </td>
                    <td className="text-center py-4">
                      <span className={`font-bold ${getScoreColor(location.safetyScore)}`}>
                        {location.safetyScore}
                      </span>
                    </td>
                    <td className="text-center py-4 text-gray-600">
                      {((location.incidents / location.visitors) * 100).toFixed(2)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* AI Performance Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <Activity className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Pattern Detection</h3>
              <p className="text-sm text-gray-600">AI behavioral analysis</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Anomaly Detection</span>
              <span className="font-semibold text-blue-600">96.4%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Pattern Recognition</span>
              <span className="font-semibold text-blue-600">89.2%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Risk Assessment</span>
              <span className="font-semibold text-blue-600">93.7%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Response Efficiency</h3>
              <p className="text-sm text-gray-600">Emergency response metrics</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Average Response</span>
              <span className="font-semibold text-green-600">8.3 min</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Resolution Rate</span>
              <span className="font-semibold text-green-600">98.2%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Tourist Satisfaction</span>
              <span className="font-semibold text-green-600">4.8/5.0</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-purple-100 p-3 rounded-full">
              <Globe className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">System Coverage</h3>
              <p className="text-sm text-gray-600">Regional monitoring scope</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Active Zones</span>
              <span className="font-semibold text-purple-600">47</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">IoT Devices</span>
              <span className="font-semibold text-purple-600">156</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Coverage Area</span>
              <span className="font-semibold text-purple-600">98.5%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}