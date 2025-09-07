import { useState, useRef, useEffect } from 'react';

interface Tourist {
  id: string;
  name: string;
  location: { lat: number; lng: number };
  status: 'safe' | 'warning' | 'emergency';
  lastUpdate: string;
}

interface Zone {
  id: string;
  name: string;
  type: 'safe' | 'risk' | 'restricted';
  coordinates: { lat: number; lng: number; radius: number };
}

// Google Maps integration
declare global {
  interface Window {
    google: any;
    initMap: () => void;
  }
}

export function MapView() {
  const [viewMode, setViewMode] = useState<'tourists' | 'zones' | 'both'>('both');
  const [selectedTourist, setSelectedTourist] = useState<Tourist | null>(null);
  const [useGoogleMaps, setUseGoogleMaps] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  // Initialize Google Maps
  useEffect(() => {
    if (useGoogleMaps && mapRef.current && window.google) {
      initGoogleMap();
    }
  }, [useGoogleMaps]);

  const initGoogleMap = () => {
    if (!mapRef.current || !window.google) return;

    // Initialize map centered on Northeast India
    googleMapRef.current = new window.google.maps.Map(mapRef.current, {
      center: { lat: 25.6593, lng: 94.1716 }, // Kaziranga area
      zoom: 12,
      mapTypeId: 'roadmap',
      styles: [
        {
          featureType: 'poi.government',
          elementType: 'labels',
          stylers: [{ visibility: 'on' }]
        }
      ]
    });

    // Add tourist markers
    addTouristMarkers();
    
    // Add zone overlays
    addZoneOverlays();
  };

  const addTouristMarkers = () => {
    if (!googleMapRef.current) return;
    
    // Clear existing markers
    markersRef.current.forEach(marker => marker.setMap(null));
    markersRef.current = [];

    tourists.forEach(tourist => {
      const marker = new window.google.maps.Marker({
        position: tourist.location,
        map: googleMapRef.current,
        title: tourist.name,
        icon: {
          url: getMarkerIcon(tourist.status),
          scaledSize: new window.google.maps.Size(32, 32)
        }
      });

      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div class="p-2">
            <h3 class="font-bold text-blue-600">${tourist.name}</h3>
            <p class="text-sm">Status: <span class="font-semibold ${getStatusTextColor(tourist.status)}">${tourist.status.toUpperCase()}</span></p>
            <p class="text-xs text-gray-600">Last Update: ${tourist.lastUpdate}</p>
          </div>
        `
      });

      marker.addListener('click', () => {
        setSelectedTourist(tourist);
        infoWindow.open(googleMapRef.current, marker);
      });

      markersRef.current.push(marker);
    });
  };

  const addZoneOverlays = () => {
    if (!googleMapRef.current) return;

    zones.forEach(zone => {
      new window.google.maps.Circle({
        strokeColor: getZoneStrokeColor(zone.type),
        strokeOpacity: 0.8,
        strokeWeight: 2,
        fillColor: getZoneFillColor(zone.type),
        fillOpacity: 0.35,
        map: googleMapRef.current,
        center: zone.coordinates,
        radius: zone.coordinates.radius * 1000 // Convert to meters
      });
    });
  };

  const getMarkerIcon = (status: string) => {
    const baseUrl = 'https://maps.google.com/mapfiles/ms/icons/';
    switch (status) {
      case 'safe': return `${baseUrl}green-dot.png`;
      case 'warning': return `${baseUrl}yellow-dot.png`;
      case 'emergency': return `${baseUrl}red-dot.png`;
      default: return `${baseUrl}blue-dot.png`;
    }
  };

  const getZoneStrokeColor = (type: string) => {
    switch (type) {
      case 'safe': return '#16a34a';
      case 'risk': return '#f59e0b';
      case 'restricted': return '#dc2626';
      default: return '#6b7280';
    }
  };

  const getZoneFillColor = (type: string) => {
    switch (type) {
      case 'safe': return '#16a34a';
      case 'risk': return '#f59e0b';
      case 'restricted': return '#dc2626';
      default: return '#6b7280';
    }
  };

  const getStatusTextColor = (status: string) => {
    switch (status) {
      case 'safe': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'emergency': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const loadGoogleMaps = () => {
    if (window.google) {
      setUseGoogleMaps(true);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap`;
    script.async = true;
    script.defer = true;
    
    window.initMap = () => {
      setUseGoogleMaps(true);
    };
    
    document.head.appendChild(script);
  };

  const tourists: Tourist[] = [
    {
      id: '001', 
      name: 'Rajesh Sharma', 
      location: { lat: 25.6593, lng: 94.1716 }, 
      status: 'safe',
      lastUpdate: '2 minutes ago'
    },
    {
      id: '002', 
      name: 'Priya Devi', 
      location: { lat: 25.6800, lng: 94.1900 }, 
      status: 'warning',
      lastUpdate: '5 minutes ago'
    },
    {
      id: '003', 
      name: 'Amit Kumar', 
      location: { lat: 25.6400, lng: 94.1500 }, 
      status: 'safe',
      lastUpdate: '1 minute ago'
    },
    {
      id: '004', 
      name: 'Emergency Alert', 
      location: { lat: 25.6700, lng: 94.1800 }, 
      status: 'emergency',
      lastUpdate: 'Active now'
    }
  ];

  const zones: Zone[] = [
    {
      id: '1',
      name: 'Kaziranga Core Area',
      type: 'safe',
      coordinates: { lat: 25.6593, lng: 94.1716, radius: 2 }
    },
    {
      id: '2',
      name: 'Brahmaputra Riverbank',
      type: 'risk',
      coordinates: { lat: 25.6800, lng: 94.1900, radius: 1.5 }
    },
    {
      id: '3',
      name: 'Restricted Wildlife Zone',
      type: 'restricted',
      coordinates: { lat: 25.6400, lng: 94.1500, radius: 1 }
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'emergency': return 'text-red-600 bg-red-100';
      case 'risk': return 'text-yellow-600 bg-yellow-100';
      case 'restricted': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getZoneColor = (type: string) => {
    switch (type) {
      case 'safe': return 'border-green-500 bg-green-50';
      case 'risk': return 'border-yellow-500 bg-yellow-50';
      case 'restricted': return 'border-red-500 bg-red-50';
      default: return 'border-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="h-full flex font-govt">
      {/* Map Area - Google Maps or Custom Visualization */}
      <div className="flex-1 relative bg-gradient-to-br from-green-50 via-blue-50 to-blue-100">
        {/* Map Toggle Controls - Improved Layout */}
        <div className="absolute top-8 left-8 z-10 bg-white rounded-xl shadow-xl p-6 max-w-sm border border-gray-200">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
            </div>
            <div>
              <h3 className="text-lg font-bold text-blue-700">Map Controls</h3>
              <p className="text-sm text-gray-600">Display & Navigation Options</p>
            </div>
          </div>
          
          {/* Google Maps Toggle - Enhanced */}
          <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-semibold text-blue-800">Google Maps</span>
              </div>
              <button
                onClick={loadGoogleMaps}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all transform hover:scale-105 shadow-md ${
                  useGoogleMaps 
                    ? 'bg-green-500 text-white shadow-green-200' 
                    : 'bg-blue-500 text-white hover:bg-blue-600 shadow-blue-200'
                }`}
              >
                {useGoogleMaps ? 'Active' : 'Enable'}
              </button>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              {useGoogleMaps ? 'Live Google Maps with real-time data' : 'Enable for satellite imagery and street view'}
            </p>
          </div>

          {/* View Mode Controls - Enhanced */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center space-x-2">
              <span>View Modes</span>
            </h4>
            {[
              { key: 'tourists', label: 'Tourist Monitoring', desc: 'Show tourist locations' },
              { key: 'zones', label: 'Security Zones', desc: 'Display safety areas' },
              { key: 'both', label: 'Complete Overview', desc: 'Full monitoring view' }
            ].map(({ key, label, desc }) => (
              <button
                key={key}
                onClick={() => setViewMode(key as any)}
                className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl text-sm font-medium transition-all transform hover:scale-[1.02] ${
                  viewMode === key 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                    : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="text-left">
                  <div className="font-semibold">{label}</div>
                  <div className={`text-xs ${viewMode === key ? 'text-blue-100' : 'text-gray-500'}`}>{desc}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Controls - Enhanced */}
        <div className="absolute top-8 right-8 z-10 bg-white rounded-xl shadow-xl p-4 border border-gray-200">
          <div className="flex flex-col space-y-3">
            <div className="text-center mb-2">
              <h4 className="text-sm font-semibold text-gray-700">Quick Actions</h4>
            </div>
            <button className="bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg">
              <div className="text-xs mt-1">Navigate</div>
            </button>
            <button className="bg-gray-600 text-white p-4 rounded-xl hover:bg-gray-700 transition-all transform hover:scale-105 shadow-lg">
              <div className="text-xs mt-1">Settings</div>
            </button>
            <button className="bg-green-600 text-white p-4 rounded-xl hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg">
              <div className="text-xs mt-1">Analytics</div>
            </button>
          </div>
        </div>

        {/* Google Maps Container */}
        {useGoogleMaps ? (
          <div ref={mapRef} className="h-full w-full" />
        ) : (
          /* Custom Map Visualization */
          <div className="h-full relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-blue-50 to-blue-100">
              {/* Grid Pattern */}
              <div className="absolute inset-0 opacity-20"
                   style={{
                     backgroundImage: `
                       linear-gradient(rgba(30,64,175,0.1) 1px, transparent 1px),
                       linear-gradient(90deg, rgba(30,64,175,0.1) 1px, transparent 1px)
                     `,
                     backgroundSize: '50px 50px'
                   }}>
              </div>

              {/* Security Zone Markers */}
              {(viewMode === 'zones' || viewMode === 'both') && zones.map((zone) => (
                <div
                  key={zone.id}
                  className={`absolute border-3 rounded-full ${getZoneColor(zone.type)} opacity-80 transition-all hover:opacity-100`}
                  style={{
                    left: `${(zone.coordinates.lng - 94.1) * 1000 + 200}px`,
                    top: `${(25.7 - zone.coordinates.lat) * 1000 + 100}px`,
                    width: `${zone.coordinates.radius * 40}px`,
                    height: `${zone.coordinates.radius * 40}px`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white px-3 py-2 shadow-lg rounded">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-semibold text-blue-600">
                          {zone.name}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Tourist Markers */}
              {(viewMode === 'tourists' || viewMode === 'both') && tourists.map((tourist) => (
                <button
                  key={tourist.id}
                  onClick={() => setSelectedTourist(tourist)}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-3 rounded-full shadow-xl hover:scale-125 transition-all duration-200 ${getStatusColor(tourist.status)} border-2 border-white`}
                  style={{
                    left: `${(tourist.location.lng - 94.1) * 1000 + 200}px`,
                    top: `${(25.7 - tourist.location.lat) * 1000 + 100}px`
                  }}
                >
                  {tourist.status === 'emergency' ? (
                    <span className="text-lg font-bold animate-bounce">!</span>
                  ) : (
                    <span className="text-lg font-bold">•</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Legend - Enhanced */}
        <div className="absolute bottom-8 left-8 bg-white rounded-xl shadow-xl p-6 max-w-sm border border-gray-200">
          <div className="flex items-center space-x-2 mb-6">
            <h4 className="text-lg font-bold text-blue-700">Map Legend</h4>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center border border-green-500 shadow-sm">
              </div>
              <span className="font-medium text-gray-700">Safe Tourist</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center border border-yellow-500 shadow-sm">
              </div>
              <span className="font-medium text-gray-700">Warning Status</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center border border-red-500 shadow-sm">
              </div>
              <span className="font-medium text-gray-700">Emergency Alert</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 border-2 border-green-500 bg-green-50 rounded-full shadow-sm"></div>
              <span className="font-medium text-gray-700">Safe Zone</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 border-2 border-yellow-500 bg-yellow-50 rounded-full shadow-sm"></div>
              <span className="font-medium text-gray-700">Risk Zone</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 border-2 border-red-500 bg-red-50 rounded-full shadow-sm"></div>
              <span className="font-medium text-gray-700">Restricted Area</span>
            </div>
          </div>
        </div>
      </div>

      {/* Side Panel */}
      <div className="w-80 bg-white shadow-lg overflow-y-auto">
        <div className="p-6 border-b border-gray-200 bg-blue-600">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Live Monitoring</h3>
              <p className="text-blue-200 text-sm">Tourist safety tracking</p>
            </div>
          </div>
        </div>

        {/* Selected Tourist Details */}
        {selectedTourist && (
          <div className="p-4 border-b bg-blue-50">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-blue-600">Tourist Details</h4>
              <button 
                onClick={() => setSelectedTourist(null)}
                className="text-gray-500 hover:text-gray-700 font-bold text-lg"
              >
                ×
              </button>
            </div>
            <div className="space-y-3">
              <div className="bg-white p-3 rounded border">
                <span className="text-xs text-gray-600">Name:</span>
                <span className="ml-2 font-semibold text-blue-600">{selectedTourist.name}</span>
              </div>
              <div className="bg-white p-3 rounded border">
                <span className="text-xs text-gray-600">Status:</span>
                <span className={`ml-2 px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(selectedTourist.status)}`}>
                  {selectedTourist.status.toUpperCase()}
                </span>
              </div>
              <div className="bg-white p-3 rounded border">
                <span className="text-xs text-gray-600">Location:</span>
                <span className="ml-2 font-mono text-xs text-blue-600">
                  {selectedTourist.location.lat.toFixed(4)}, {selectedTourist.location.lng.toFixed(4)}
                </span>
              </div>
              <div className="bg-white p-3 rounded border">
                <span className="text-xs text-gray-600">Last Update:</span>
                <span className="ml-2 font-medium text-green-600">{selectedTourist.lastUpdate}</span>
              </div>
            </div>
          </div>
        )}

        {/* Tourist List */}
        <div className="p-4">
          <h4 className="text-sm font-semibold text-blue-600 mb-4">
            Active Tourists ({tourists.length})
          </h4>
          <div className="space-y-3">
            {tourists.map((tourist) => (
              <button
                key={tourist.id}
                onClick={() => setSelectedTourist(tourist)}
                className={`w-full text-left bg-white border rounded-lg p-4 transition-all hover:shadow-lg ${
                  selectedTourist?.id === tourist.id 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-blue-600">{tourist.name}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(tourist.status)}`}>
                    {tourist.status}
                  </span>
                </div>
                <div className="text-xs text-gray-600 mb-1">
                  Last seen: {tourist.lastUpdate}
                </div>
                <div className="text-xs text-gray-500 font-mono">
                  {tourist.location.lat.toFixed(4)}, {tourist.location.lng.toFixed(4)}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Zone Status */}
        <div className="p-4 border-t border-gray-200">
          <h4 className="text-sm font-semibold text-blue-600 mb-4">Security Zone Status</h4>
          <div className="space-y-3">
            {zones.map((zone) => (
              <div key={zone.id} className="bg-white border rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-blue-600">{zone.name}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(zone.type)}`}>
                    {zone.type.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}