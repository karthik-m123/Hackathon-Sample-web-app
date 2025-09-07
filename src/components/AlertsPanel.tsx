import React, { useState, useEffect } from 'react';
import { UserRole } from '../App';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  AlertTriangle, 
  Clock, 
  MapPin, 
  User, 
  CheckCircle, 
  XCircle,
  Eye,
  MessageSquare,
  Phone,
  Navigation,
  Shield,
  Power
} from 'lucide-react';

interface Alert {
  id: string;
  type: 'anomaly' | 'geofence' | 'emergency' | 'weather' | 'medical';
  priority: 'critical' | 'high' | 'medium' | 'low';
  tourist: {
    id: string;
    name: string;
    location: string;
  };
  message: string;
  timestamp: Date;
  status: 'active' | 'investigating' | 'resolved';
  assignedTo?: string;
  aiConfidence?: number;
}

interface AlertsPanelProps {
  userRole: UserRole;
}

export function AlertsPanel({ userRole }: AlertsPanelProps) {
  const { t } = useLanguage();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'resolved'>('all');
  const [filterPriority, setFilterPriority] = useState<'all' | 'critical' | 'high' | 'medium' | 'low'>('all');
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

  // Initialize with sample alerts
  useEffect(() => {
    const initialAlerts: Alert[] = [
      {
        id: 'ALT001',
        type: 'emergency',
        priority: 'critical',
        tourist: { id: 'T001', name: 'Sarah Johnson', location: 'Kaziranga National Park' },
        message: 'Panic button activated. Tourist reported feeling unsafe in remote area.',
        timestamp: new Date(Date.now() - 300000), // 5 minutes ago
        status: 'active',
        aiConfidence: 0.95
      },
      {
        id: 'ALT002',
        type: 'anomaly',
        priority: 'high',
        tourist: { id: 'T002', name: 'Mike Chen', location: 'Cherrapunji Hills' },
        message: 'AI detected unusual movement pattern. Tourist stationary for 3+ hours in remote location.',
        timestamp: new Date(Date.now() - 900000), // 15 minutes ago
        status: 'investigating',
        assignedTo: 'Officer Sharma',
        aiConfidence: 0.87
      },
      {
        id: 'ALT003',
        type: 'geofence',
        priority: 'medium',
        tourist: { id: 'T003', name: 'John Smith', location: 'Tawang Border Area' },
        message: 'Tourist entered restricted military zone without authorization.',
        timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
        status: 'active',
        aiConfidence: 0.92
      },
      {
        id: 'ALT004',
        type: 'weather',
        priority: 'high',
        tourist: { id: 'T004', name: 'Lisa Wong', location: 'Mawsynram' },
        message: 'Severe weather alert: Heavy rainfall and landslide risk in tourist area.',
        timestamp: new Date(Date.now() - 3600000), // 1 hour ago
        status: 'active'
      },
      {
        id: 'ALT005',
        type: 'medical',
        priority: 'medium',
        tourist: { id: 'T005', name: 'David Kumar', location: 'Shillong Hospital' },
        message: 'Tourist reported medical emergency. Ambulance dispatched.',
        timestamp: new Date(Date.now() - 7200000), // 2 hours ago
        status: 'resolved',
        assignedTo: 'Medical Team Alpha'
      }
    ];
    setAlerts(initialAlerts);
  }, []);

  // Simulate real-time alert updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Occasionally add a new alert or update existing ones
      if (Math.random() < 0.3) {
        const newAlert: Alert = {
          id: `ALT${String(Date.now()).slice(-3)}`,
          type: ['anomaly', 'geofence', 'weather'][Math.floor(Math.random() * 3)] as any,
          priority: ['medium', 'high'][Math.floor(Math.random() * 2)] as any,
          tourist: {
            id: `T${Math.floor(Math.random() * 100)}`,
            name: ['Tourist A', 'Tourist B', 'Tourist C'][Math.floor(Math.random() * 3)],
            location: ['Kaziranga', 'Cherrapunji', 'Tawang'][Math.floor(Math.random() * 3)]
          },
          message: 'AI detected anomalous behavior pattern requiring investigation.',
          timestamp: new Date(),
          status: 'active',
          aiConfidence: 0.75 + Math.random() * 0.2
        };
        
        setAlerts(prev => [newAlert, ...prev.slice(0, 9)]); // Keep only 10 alerts
      }
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const filteredAlerts = alerts.filter(alert => {
    if (filterStatus !== 'all' && alert.status !== filterStatus) return false;
    if (filterPriority !== 'all' && alert.priority !== filterPriority) return false;
    return true;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-600 bg-red-100 border-red-200';
      case 'high': return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'medium': return 'text-amber-600 bg-amber-100 border-amber-200';
      case 'low': return 'text-blue-600 bg-blue-100 border-blue-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-red-600 bg-red-100';
      case 'investigating': return 'text-amber-600 bg-amber-100';
      case 'resolved': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'emergency': return <Shield className="h-4 w-4" />;
      case 'anomaly': return <Power className="h-4 w-4" />;
      case 'geofence': return <MapPin className="h-4 w-4" />;
      case 'weather': return <AlertTriangle className="h-4 w-4" />;
      case 'medical': return <User className="h-4 w-4" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  const handleStatusUpdate = (alertId: string, newStatus: Alert['status']) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, status: newStatus } : alert
    ));
  };

  return (
    <div className="h-full flex">
      {/* Alerts List */}
      <div className="flex-1 bg-gray-50 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{t('dashboardContent.alertManagement')}</h1>
              <p className="text-gray-600">{t('dashboardContent.aiPoweredSafetyAlerts')}</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span>{filteredAlerts.filter(a => a.status === 'active').length} {t('status.active')}</span>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-4 mb-6">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="investigating">Investigating</option>
              <option value="resolved">Resolved</option>
            </select>
            
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option value="all">All Priority</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          {/* Alerts */}
          <div className="space-y-4">
            {filteredAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`bg-white rounded-lg p-4 shadow-sm border-l-4 cursor-pointer hover:shadow-md transition-shadow ${
                  alert.priority === 'critical' ? 'border-l-red-500' :
                  alert.priority === 'high' ? 'border-l-orange-500' :
                  alert.priority === 'medium' ? 'border-l-amber-500' : 'border-l-blue-500'
                } ${selectedAlert?.id === alert.id ? 'ring-2 ring-blue-500' : ''}`}
                onClick={() => setSelectedAlert(alert)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${getPriorityColor(alert.priority)}`}>
                      {getTypeIcon(alert.type)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-900">{alert.id}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(alert.priority)}`}>
                          {alert.priority.toUpperCase()}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(alert.status)}`}>
                          {alert.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{alert.type.toUpperCase()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>{new Date(alert.timestamp).toLocaleTimeString()}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <p className="text-gray-900 mb-2">{alert.message}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{alert.tourist.name}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{alert.tourist.location}</span>
                    </div>
                    {alert.aiConfidence && (
                      <div className="flex items-center space-x-1">
                        <Power className="h-4 w-4" />
                        <span>AI: {Math.round(alert.aiConfidence * 100)}%</span>
                      </div>
                    )}
                  </div>
                </div>

                {alert.status === 'active' && (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStatusUpdate(alert.id, 'investigating');
                      }}
                      className="px-3 py-1 bg-amber-600 text-white text-sm rounded hover:bg-amber-700 transition-colors"
                    >
                      Investigate
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStatusUpdate(alert.id, 'resolved');
                      }}
                      className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                    >
                      Resolve
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alert Details Sidebar */}
      {selectedAlert && (
        <div className="w-96 bg-white border-l shadow-lg overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Alert Details</h3>
              <button
                onClick={() => setSelectedAlert(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <XCircle className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600">Alert ID</label>
                <p className="font-mono text-lg">{selectedAlert.id}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">Type & Priority</label>
                <div className="flex items-center space-x-2 mt-1">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(selectedAlert.priority)}`}>
                    {selectedAlert.type.toUpperCase()}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(selectedAlert.priority)}`}>
                    {selectedAlert.priority.toUpperCase()}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">Tourist Information</label>
                <div className="bg-gray-50 rounded-lg p-3 mt-1">
                  <p className="font-medium">{selectedAlert.tourist.name}</p>
                  <p className="text-sm text-gray-600">ID: {selectedAlert.tourist.id}</p>
                  <p className="text-sm text-gray-600">Location: {selectedAlert.tourist.location}</p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">Alert Message</label>
                <p className="mt-1 text-gray-900">{selectedAlert.message}</p>
              </div>

              {selectedAlert.aiConfidence && (
                <div>
                  <label className="text-sm font-medium text-gray-600">AI Confidence</label>
                  <div className="mt-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600">Confidence Level</span>
                      <span className="text-sm font-medium">{Math.round(selectedAlert.aiConfidence * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${selectedAlert.aiConfidence * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="text-sm font-medium text-gray-600">Status</label>
                <span className={`ml-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedAlert.status)}`}>
                  {selectedAlert.status.toUpperCase()}
                </span>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">Timestamp</label>
                <p className="mt-1">{selectedAlert.timestamp.toLocaleString()}</p>
              </div>

              {selectedAlert.assignedTo && (
                <div>
                  <label className="text-sm font-medium text-gray-600">Assigned To</label>
                  <p className="mt-1 font-medium">{selectedAlert.assignedTo}</p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-3">
              <button className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                <Eye className="h-4 w-4" />
                <span>View on Map</span>
              </button>
              
              <button className="w-full flex items-center justify-center space-x-2 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                <Phone className="h-4 w-4" />
                <span>Contact Tourist</span>
              </button>
              
              <button className="w-full flex items-center justify-center space-x-2 bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">
                <MessageSquare className="h-4 w-4" />
                <span>Send Message</span>
              </button>
              
              <button className="w-full flex items-center justify-center space-x-2 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors">
                <Navigation className="h-4 w-4" />
                <span>Dispatch Unit</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}