import React, { useState } from 'react';
import { UserRole } from '../App';
import { 
  Shield, 
  AlertTriangle, 
  Phone, 
  MapPin, 
  Clock,
  Users,
  Car,
  Radio,
  FileText,
  CheckCircle,
  XCircle,
  Navigation,
  Heart,
  Power,
  Activity
} from 'lucide-react';

interface EmergencyCase {
  id: string;
  tourist: {
    name: string;
    id: string;
    location: string;
    coordinates: { lat: number; lng: number };
  };
  type: 'missing' | 'medical' | 'accident' | 'panic' | 'natural_disaster';
  priority: 'critical' | 'high' | 'medium';
  status: 'active' | 'responding' | 'resolved';
  timestamp: Date;
  description: string;
  assignedUnits: string[];
  responseTime?: number;
  efiRNumber?: string;
}

interface EmergencyResponseProps {
  userRole: UserRole;
}

export function EmergencyResponse({ userRole }: EmergencyResponseProps) {
  const [activeTab, setActiveTab] = useState<'active' | 'efir' | 'resources'>('active');
  const [selectedCase, setSelectedCase] = useState<EmergencyCase | null>(null);

  const emergencyCases: EmergencyCase[] = [
    {
      id: 'EMG001',
      tourist: {
        name: 'Sarah Johnson',
        id: 'TID-2024-001248',
        location: 'Cherrapunji Hills - Remote Trail',
        coordinates: { lat: 25.2637, lng: 91.7324 }
      },
      type: 'panic',
      priority: 'critical',
      status: 'active',
      timestamp: new Date(Date.now() - 300000), // 5 minutes ago
      description: 'Tourist activated panic button. Last known location in remote hiking trail. No response to communication attempts.',
      assignedUnits: ['Patrol Unit Alpha', 'Medical Team 2'],
      efiRNumber: 'FIR-2024-CH-001'
    },
    {
      id: 'EMG002',
      tourist: {
        name: 'Mike Chen',
        id: 'TID-2024-001251',
        location: 'Kaziranga National Park',
        coordinates: { lat: 26.6593, lng: 93.1716 }
      },
      type: 'missing',
      priority: 'high',
      status: 'responding',
      timestamp: new Date(Date.now() - 7200000), // 2 hours ago
      description: 'Tourist missing for 2+ hours. Last GPS signal near park boundary. Vehicle found abandoned.',
      assignedUnits: ['Search Team Beta', 'Patrol Unit Gamma', 'K9 Unit'],
      responseTime: 15,
      efiRNumber: 'FIR-2024-KZ-002'
    },
    {
      id: 'EMG003',
      tourist: {
        name: 'Lisa Wong',
        id: 'TID-2024-001250',
        location: 'Mawsynram Hospital',
        coordinates: { lat: 25.2958, lng: 91.5808 }
      },
      type: 'medical',
      priority: 'high',
      status: 'resolved',
      timestamp: new Date(Date.now() - 14400000), // 4 hours ago
      description: 'Tourist reported severe altitude sickness. Ambulance dispatched and patient stabilized.',
      assignedUnits: ['Ambulance Unit 1', 'Medical Team 1'],
      responseTime: 12,
      efiRNumber: 'MED-2024-MW-001'
    }
  ];

  const availableResources = [
    { type: 'patrol', name: 'Patrol Unit Alpha', status: 'deployed', location: 'Cherrapunji' },
    { type: 'patrol', name: 'Patrol Unit Beta', status: 'available', location: 'Shillong Base' },
    { type: 'patrol', name: 'Patrol Unit Gamma', status: 'deployed', location: 'Kaziranga' },
    { type: 'medical', name: 'Ambulance Unit 1', status: 'available', location: 'Mawsynram Hospital' },
    { type: 'medical', name: 'Medical Team 1', status: 'available', location: 'Central Hospital' },
    { type: 'medical', name: 'Medical Team 2', status: 'deployed', location: 'Cherrapunji' },
    { type: 'search', name: 'Search Team Beta', status: 'deployed', location: 'Kaziranga' },
    { type: 'search', name: 'K9 Unit', status: 'deployed', location: 'Kaziranga' }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'missing': return <Users className="h-4 w-4" />;
      case 'medical': return <Heart className="h-4 w-4" />;
      case 'accident': return <AlertTriangle className="h-4 w-4" />;
      case 'panic': return <Shield className="h-4 w-4" />;
      case 'natural_disaster': return <Power className="h-4 w-4" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-600 bg-red-100 border-red-200';
      case 'high': return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'medium': return 'text-amber-600 bg-amber-100 border-amber-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-red-600 bg-red-100';
      case 'responding': return 'text-amber-600 bg-amber-100';
      case 'resolved': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'patrol': return <Car className="h-4 w-4" />;
      case 'medical': return <Heart className="h-4 w-4" />;
      case 'search': return <Users className="h-4 w-4" />;
      default: return <Shield className="h-4 w-4" />;
    }
  };

  const handleCaseAction = (caseId: string, action: 'respond' | 'resolve') => {
    // In a real app, this would update the backend
    console.log(`${action} action for case ${caseId}`);
  };

  const generateAutoEFIR = (emergencyCase: EmergencyCase) => {
    return {
      firNumber: emergencyCase.efiRNumber || `FIR-2024-${Date.now()}`,
      dateTime: emergencyCase.timestamp,
      location: emergencyCase.tourist.location,
      touristDetails: {
        name: emergencyCase.tourist.name,
        digitalId: emergencyCase.tourist.id
      },
      incidentType: emergencyCase.type.replace('_', ' ').toUpperCase(),
      description: emergencyCase.description,
      status: 'Active Investigation',
      assignedOfficer: 'Auto-assigned based on location'
    };
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 bg-white border-b">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Emergency Response Center</h1>
            <p className="text-gray-600">Real-time incident management and automated E-FIR system</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-red-600">
              <Activity className="h-4 w-4 animate-pulse" />
              <span className="text-sm font-medium">
                {emergencyCases.filter(c => c.status === 'active').length} Active Emergencies
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1">
          {[
            { key: 'active', label: 'Active Cases', icon: Shield },
            { key: 'efir', label: 'E-FIR System', icon: FileText },
            { key: 'resources', label: 'Resources', icon: Car }
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === key 
                  ? 'bg-blue-100 text-blue-600' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          {activeTab === 'active' && (
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {emergencyCases.map((emergencyCase) => (
                  <div
                    key={emergencyCase.id}
                    className={`bg-white rounded-lg p-6 shadow-sm border-l-4 cursor-pointer hover:shadow-md transition-shadow ${
                      emergencyCase.priority === 'critical' ? 'border-l-red-500' :
                      emergencyCase.priority === 'high' ? 'border-l-orange-500' : 'border-l-amber-500'
                    } ${selectedCase?.id === emergencyCase.id ? 'ring-2 ring-blue-500' : ''}`}
                    onClick={() => setSelectedCase(emergencyCase)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full ${getPriorityColor(emergencyCase.priority)}`}>
                          {getTypeIcon(emergencyCase.type)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{emergencyCase.id}</h3>
                          <p className="text-sm text-gray-600">{emergencyCase.type.replace('_', ' ').toUpperCase()}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(emergencyCase.priority)}`}>
                          {emergencyCase.priority.toUpperCase()}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(emergencyCase.status)}`}>
                          {emergencyCase.status.toUpperCase()}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <Users className="h-4 w-4 text-gray-600" />
                          <span className="font-medium text-gray-900">{emergencyCase.tourist.name}</span>
                        </div>
                        <p className="text-sm text-gray-600">{emergencyCase.tourist.id}</p>
                      </div>

                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <MapPin className="h-4 w-4 text-gray-600" />
                          <span className="text-sm font-medium text-gray-900">Location</span>
                        </div>
                        <p className="text-sm text-gray-600">{emergencyCase.tourist.location}</p>
                      </div>

                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <Clock className="h-4 w-4 text-gray-600" />
                          <span className="text-sm font-medium text-gray-900">Reported</span>
                        </div>
                        <p className="text-sm text-gray-600">
                          {emergencyCase.timestamp.toLocaleString()}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-700">{emergencyCase.description}</p>
                      </div>

                      {emergencyCase.assignedUnits.length > 0 && (
                        <div>
                          <p className="text-sm font-medium text-gray-900 mb-1">Assigned Units:</p>
                          <div className="flex flex-wrap gap-1">
                            {emergencyCase.assignedUnits.map((unit, idx) => (
                              <span key={idx} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                                {unit}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {emergencyCase.responseTime && (
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-green-600" />
                          <span className="text-sm text-green-600 font-medium">
                            Response time: {emergencyCase.responseTime} minutes
                          </span>
                        </div>
                      )}
                    </div>

                    {emergencyCase.status === 'active' && (
                      <div className="flex space-x-2 mt-4 pt-4 border-t">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCaseAction(emergencyCase.id, 'respond');
                          }}
                          className="flex-1 px-3 py-2 bg-amber-600 text-white text-sm rounded hover:bg-amber-700 transition-colors"
                        >
                          Dispatch Units
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCaseAction(emergencyCase.id, 'resolve');
                          }}
                          className="flex-1 px-3 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                        >
                          Mark Resolved
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'efir' && (
            <div className="p-6">
              <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6 border-b">
                  <h3 className="text-lg font-semibold text-gray-900">Automated E-FIR Generation</h3>
                  <p className="text-sm text-gray-600">Blockchain-secured incident reports generated automatically</p>
                </div>
                <div className="p-6">
                  <div className="space-y-6">
                    {emergencyCases
                      .filter(c => c.efiRNumber)
                      .map((emergencyCase) => {
                        const efir = generateAutoEFIR(emergencyCase);
                        return (
                          <div key={emergencyCase.id} className="border rounded-lg p-4">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center space-x-3">
                                <div className="bg-blue-100 p-2 rounded-full">
                                  <FileText className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                  <h4 className="font-semibold text-gray-900">{efir.firNumber}</h4>
                                  <p className="text-sm text-gray-600">{efir.incidentType}</p>
                                </div>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(emergencyCase.status)}`}>
                                {efir.status}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                              <div>
                                <p className="text-sm font-medium text-gray-700">Tourist Details:</p>
                                <p className="text-sm text-gray-600">{efir.touristDetails.name}</p>
                                <p className="text-xs text-gray-500 font-mono">{efir.touristDetails.digitalId}</p>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-700">Date & Time:</p>
                                <p className="text-sm text-gray-600">{efir.dateTime.toLocaleString()}</p>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-700">Location:</p>
                                <p className="text-sm text-gray-600">{efir.location}</p>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-700">Assigned Officer:</p>
                                <p className="text-sm text-gray-600">{efir.assignedOfficer}</p>
                              </div>
                            </div>

                            <div className="mb-4">
                              <p className="text-sm font-medium text-gray-700 mb-1">Incident Description:</p>
                              <p className="text-sm text-gray-600">{efir.description}</p>
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t">
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span>Blockchain secured</span>
                              </div>
                              <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
                                View Full Report
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'resources' && (
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {availableResources.map((resource, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 shadow-sm border">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full ${
                          resource.status === 'available' ? 'bg-green-100' : 'bg-amber-100'
                        }`}>
                          {getResourceIcon(resource.type)}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{resource.name}</h4>
                          <p className="text-sm text-gray-600 capitalize">{resource.type}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        resource.status === 'available' 
                          ? 'text-green-600 bg-green-100'
                          : 'text-amber-600 bg-amber-100'
                      }`}>
                        {resource.status.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{resource.location}</span>
                    </div>

                    {resource.status === 'available' && (
                      <button className="w-full mt-3 px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
                        Dispatch Unit
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Case Details Sidebar */}
        {selectedCase && activeTab === 'active' && (
          <div className="w-96 bg-white border-l shadow-lg overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Case Details</h3>
                <button
                  onClick={() => setSelectedCase(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <XCircle className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`p-3 rounded-full ${getPriorityColor(selectedCase.priority)}`}>
                      {getTypeIcon(selectedCase.type)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{selectedCase.id}</h4>
                      <p className="text-sm text-gray-600">{selectedCase.type.replace('_', ' ').toUpperCase()}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(selectedCase.priority)}`}>
                      {selectedCase.priority.toUpperCase()}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedCase.status)}`}>
                      {selectedCase.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Tourist Information</h4>
                  <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                    <div>
                      <span className="text-sm font-medium text-gray-700">Name:</span>
                      <span className="ml-2">{selectedCase.tourist.name}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Digital ID:</span>
                      <span className="ml-2 font-mono text-sm">{selectedCase.tourist.id}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Location:</span>
                      <span className="ml-2">{selectedCase.tourist.location}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Coordinates:</span>
                      <span className="ml-2 font-mono text-sm">
                        {selectedCase.tourist.coordinates.lat.toFixed(4)}, {selectedCase.tourist.coordinates.lng.toFixed(4)}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Incident Details</h4>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm text-gray-700">{selectedCase.description}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Timeline</h4>
                  <div className="text-sm text-gray-600">
                    <p>Reported: {selectedCase.timestamp.toLocaleString()}</p>
                    {selectedCase.responseTime && (
                      <p>Response Time: {selectedCase.responseTime} minutes</p>
                    )}
                  </div>
                </div>

                {selectedCase.assignedUnits.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Assigned Units</h4>
                    <div className="space-y-2">
                      {selectedCase.assignedUnits.map((unit, idx) => (
                        <div key={idx} className="bg-blue-50 text-blue-700 px-3 py-2 rounded text-sm">
                          {unit}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedCase.efiRNumber && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">E-FIR</h4>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4 text-blue-600" />
                        <span className="font-medium text-blue-600">{selectedCase.efiRNumber}</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">Auto-generated and blockchain secured</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 space-y-2">
                <button className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                  <Navigation className="h-4 w-4" />
                  <span>View on Map</span>
                </button>
                
                <button className="w-full flex items-center justify-center space-x-2 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                  <Phone className="h-4 w-4" />
                  <span>Contact Tourist</span>
                </button>
                
                <button className="w-full flex items-center justify-center space-x-2 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors">
                  <Radio className="h-4 w-4" />
                  <span>Radio Dispatch</span>
                </button>

                {selectedCase.status === 'active' && (
                  <button 
                    onClick={() => handleCaseAction(selectedCase.id, 'resolve')}
                    className="w-full flex items-center justify-center space-x-2 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <CheckCircle className="h-4 w-4" />
                    <span>Mark Resolved</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}