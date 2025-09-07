# Google Maps API Setup Instructions

## To enable Google Maps functionality in the MapView component:

### 1. Get Google Maps API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing project
3. Enable the "Maps JavaScript API"
4. Create credentials (API Key)
5. Restrict the API key to your domain for security

### 2. Update MapView Component
In `src/components/MapView.tsx`, replace `YOUR_API_KEY` on line 174 with your actual API key:

```javascript
script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_ACTUAL_API_KEY&callback=initMap`;
```

### 3. Alternative: Environment Variable (Recommended)
1. Create a `.env` file in the project root:
```
VITE_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
```

2. Update the MapView component to use environment variable:
```javascript
script.src = `https://maps.googleapis.com/maps/api/js?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}&callback=initMap`;
```

### 4. Features Included
- ✅ Live Google Maps integration
- ✅ Tourist location markers with status colors
- ✅ Security zone overlays
- ✅ Custom info windows
- ✅ Toggle between custom visualization and Google Maps
- ✅ Professional government styling

### 5. Map Features
- **Green markers**: Safe tourists
- **Yellow markers**: Warning status tourists  
- **Red markers**: Emergency alerts
- **Colored circles**: Security zones (safe/risk/restricted)
- **Info windows**: Click markers for tourist details

### 6. Usage
1. Click "Enable" button in the Map Controls panel
2. The system will load Google Maps automatically
3. All existing tourist and zone data will be displayed on the live map
4. Interactive markers and zones for real-time monitoring

### 7. Fallback
If Google Maps is not enabled, the system falls back to the custom visualization that works without API keys.
