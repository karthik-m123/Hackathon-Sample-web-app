import React, { useState } from 'react';
import { UserRole } from '../App';
import { 
  User, 
  MapPin, 
  Shield, 
  Clock, 
  Phone, 
  Eye,
  Filter,
  Search,
  Download,
  AlertTriangle,
  CheckCircle,
  Globe,
  Calendar
} from 'lucide-react';

interface Tourist {
  id: string;
  name: string;
  nationality: string;
  digitalId: string;
  safetyScore: number;
  status: 'safe' | 'warning' | 'emergency';
  currentLocation: string;
  lastUpdate: string;
  checkinTime: string;
  emergencyContacts: string[];
  plannedItinerary: string[];
  riskFactors: string[];
}

interface TouristListProps {
  userRole: UserRole;
}

export function TouristList({ userRole }: TouristListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'safe' | 'warning' | 'emergency'>('all');
  const [selectedTourist, setSelectedTourist] = useState<Tourist | null>(null);

  // Professional tourist data with realistic information
  const tourists: Tourist[] = [
    {
      id: 'T001',
      name: 'John Smith',
      nationality: 'USA',
      digitalId: 'TID-2024-001247',
      safetyScore: 94,
      status: 'safe',
      currentLocation: 'Kaziranga National Park - Main Gate',
      lastUpdate: '2 minutes ago',
      checkinTime: '09:15 AM',
      emergencyContacts: ['+1-555-0123', '+91-98765-43210'],
      plannedItinerary: ['Kaziranga Safari', 'Majuli Island Visit', 'Guwahati Shopping'],
      riskFactors: []
    },
    {
      id: 'T002',
      name: 'Priya Sharma',
      nationality: 'India',
      digitalId: 'TID-2024-001248',
      safetyScore: 89,
      status: 'safe',
      currentLocation: 'Shillong City Center',
      lastUpdate: '5 minutes ago',
      checkinTime: '08:30 AM',
      emergencyContacts: ['+91-98765-43211', '+91-87654-32109'],
      plannedItinerary: ['Ward Lake', 'Elephant Falls', 'Police Bazaar'],
      riskFactors: ['Weather Alert']
    },
    {
      id: 'T003',
      name: 'Robert Johnson',
      nationality: 'UK',
      digitalId: 'TID-2024-001249',
      safetyScore: 76,
      status: 'warning',
      currentLocation: 'Cherrapunji - Nohkalikai Falls',
      lastUpdate: '8 minutes ago',
      checkinTime: '07:45 AM',
      emergencyContacts: ['+44-20-7946-0958', '+91-98765-43212'],
      plannedItinerary: ['Nohkalikai Falls', 'Seven Sisters Falls', 'Living Root Bridges'],
      riskFactors: ['Remote Location', 'Weather Conditions']
    },
    {
      id: 'T004',
      name: 'Sarah Williams',
      nationality: 'Australia',
      digitalId: 'TID-2024-001250',
      safetyScore: 97,
      status: 'safe',
      currentLocation: 'Agartala - Ujjayanta Palace',
      lastUpdate: '3 minutes ago',
      checkinTime: '09:00 AM',
      emergencyContacts: ['+61-2-9876-5432', '+91-98765-43213'],
      plannedItinerary: ['Ujjayanta Palace', 'Sepahijala Wildlife Sanctuary', 'Neermahal'],
      riskFactors: []
    },
    {
      id: 'T005',
      name: 'Tanaka Hiroshi',
      nationality: 'Japan',
      digitalId: 'TID-2024-001251',
      safetyScore: 85,
      status: 'safe',
      currentLocation: 'Imphal - Kangla Fort',
      lastUpdate: '7 minutes ago',
      checkinTime: '08:15 AM',
      emergencyContacts: ['+81-3-1234-5678', '+91-98765-43214'],
      plannedItinerary: ['Kangla Fort', 'Loktak Lake', 'INA Memorial'],
      riskFactors: []
    },
    {
      id: 'T006',
      name: 'Emma Thompson',
      nationality: 'Canada',
      digitalId: 'TID-2024-001252',
      safetyScore: 65,
      status: 'emergency',
      currentLocation: 'Aizawl - GPS Signal Lost',
      lastUpdate: '15 minutes ago',
      checkinTime: '06:30 AM',
      emergencyContacts: ['+1-416-555-0189', '+91-98765-43215'],
      plannedItinerary: ['Durtlang Hills', 'Solomon Temple', 'Mizoram State Museum'],
      riskFactors: ['Communication Lost', 'Remote Area', 'Weather Alert']
    }
  ];

  const filteredTourists = tourists.filter(tourist => {
    const matchesSearch = tourist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tourist.digitalId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || tourist.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-amber-600 bg-amber-100';
      case 'emergency': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-red-600';
  };

  return (
    <div className="h-full flex">
      {/* Tourist List */}
      <div className="flex-1 bg-gray-50 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Tourist Registry</h1>
              <p className="text-gray-600">Blockchain-verified digital IDs and real-time monitoring</p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="h-4 w-4" />
                <span>Export Report</span>
              </button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tourists by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="all">All Status</option>
              <option value="safe">Safe</option>
              <option value="warning">Warning</option>
              <option value="emergency">Emergency</option>
            </select>
          </div>

          {/* Statistics Bar */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-lg p-4 border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Tourists</p>
                  <p className="text-xl font-bold">{tourists.length}</p>
                </div>
                <User className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Safe Status</p>
                  <p className="text-xl font-bold text-green-600">
                    {tourists.filter(t => t.status === 'safe').length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Warnings</p>
                  <p className="text-xl font-bold text-amber-600">
                    {tourists.filter(t => t.status === 'warning').length}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-amber-600" />
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Emergencies</p>
                  <p className="text-xl font-bold text-red-600">
                    {tourists.filter(t => t.status === 'emergency').length}
                  </p>
                </div>
                <Shield className="h-8 w-8 text-red-600" />
              </div>
            </div>
          </div>

          {/* Tourist Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredTourists.map((tourist) => (
              <div
                key={tourist.id}
                className={`bg-white rounded-lg p-4 border cursor-pointer hover:shadow-md transition-shadow ${
                  selectedTourist?.id === tourist.id ? 'ring-2 ring-blue-500' : ''
                } ${tourist.status === 'emergency' ? 'border-l-4 border-l-red-500' : ''}`}
                onClick={() => setSelectedTourist(tourist)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <User className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{tourist.name}</h3>
                      <p className="text-sm text-gray-600">{tourist.digitalId}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Globe className="h-3 w-3 text-gray-400" />
                        <span className="text-xs text-gray-600">{tourist.nationality}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(tourist.status)}`}>
                      {tourist.status.toUpperCase()}
                    </span>
                    <div className={`text-lg font-bold mt-1 ${getScoreColor(tourist.safetyScore)}`}>
                      {tourist.safetyScore}
                    </div>
                    <div className="text-xs text-gray-500">Safety Score</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">{tourist.currentLocation}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-600">Last update: {tourist.lastUpdate}</span>
                  </div>

                  <div className="flex items-center space-x-2 text-sm">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-600">Check-in: {new Date(tourist.checkinTime).toLocaleString()}</span>
                  </div>
                </div>

                {tourist.riskFactors.length > 0 && tourist.riskFactors[0] !== 'None identified' && (
                  <div className="mt-3 pt-3 border-t">
                    <div className="flex items-center space-x-2 mb-1">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                      <span className="text-sm font-medium text-amber-700">Risk Factors:</span>
                    </div>
                    <div className="text-xs text-amber-700">
                      {tourist.riskFactors.slice(0, 2).join(', ')}
                      {tourist.riskFactors.length > 2 && '...'}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredTourists.length === 0 && (
            <div className="text-center py-12">
              <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No tourists found matching your criteria</p>
            </div>
          )}
        </div>
      </div>

      {/* Tourist Details Sidebar */}
      {selectedTourist && (
        <div className="w-96 bg-white border-l shadow-lg overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Tourist Details</h3>
              <button
                onClick={() => setSelectedTourist(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              {/* Basic Info */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <User className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{selectedTourist.name}</h4>
                    <p className="text-sm text-gray-600">{selectedTourist.nationality}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Digital ID:</span>
                    <span className="ml-2 font-mono">{selectedTourist.digitalId}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Check-in:</span>
                    <span className="ml-2">{new Date(selectedTourist.checkinTime).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Safety Score */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Safety Score</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Overall Score</span>
                    <span className={`text-2xl font-bold ${getScoreColor(selectedTourist.safetyScore)}`}>
                      {selectedTourist.safetyScore}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        selectedTourist.safetyScore >= 80 ? 'bg-green-500' :
                        selectedTourist.safetyScore >= 60 ? 'bg-amber-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${selectedTourist.safetyScore}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Current Location */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Current Location</h4>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-blue-600" />
                    <span className="font-medium">{selectedTourist.currentLocation}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    Last updated: {selectedTourist.lastUpdate}
                  </p>
                </div>
              </div>

              {/* Planned Itinerary */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Planned Itinerary</h4>
                <div className="space-y-2">
                  {selectedTourist.plannedItinerary.map((location, index) => (
                    <div key={index} className="flex items-center space-x-3 text-sm">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-medium">
                        {index + 1}
                      </div>
                      <span>{location}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Factors */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Risk Factors</h4>
                <div className="space-y-2">
                  {selectedTourist.riskFactors.map((factor, index) => (
                    <div key={index} className={`px-3 py-2 rounded-lg text-sm ${
                      factor === 'None identified' 
                        ? 'bg-green-50 text-green-700' 
                        : 'bg-amber-50 text-amber-700'
                    }`}>
                      {factor}
                    </div>
                  ))}
                </div>
              </div>

              {/* Emergency Contacts */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Emergency Contacts</h4>
                <div className="space-y-2">
                  {selectedTourist.emergencyContacts.map((contact, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                      <span className="text-sm font-mono">{contact}</span>
                      <button className="text-green-600 hover:text-green-700">
                        <Phone className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-2">
              <button className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                <Eye className="h-4 w-4" />
                <span>View on Map</span>
              </button>
              
              <button className="w-full flex items-center justify-center space-x-2 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                <Phone className="h-4 w-4" />
                <span>Contact Tourist</span>
              </button>
              
              {selectedTourist.status !== 'safe' && (
                <button className="w-full flex items-center justify-center space-x-2 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors">
                  <Shield className="h-4 w-4" />
                  <span>Emergency Response</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}