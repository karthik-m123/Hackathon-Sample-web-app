import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'hindi' | 'english' | 'bengali' | 'tamil' | 'telugu' | 'gujarati' | 'marathi' | 'punjabi' | 'assamese' | 'manipuri';

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation data for major Indian languages
const translations: Record<Language, Record<string, string>> = {
  hindi: {
    // Navigation
    'dashboard': 'डैशबोर्ड',
    'liveMap': 'लाइव मानचित्र',
    'activeAlerts': 'सक्रिय अलर्ट',
    'touristMonitor': 'पर्यटक निगरानी',
    'aiAnalytics': 'AI विश्लेषण',
    'emergencyCenter': 'आपातकालीन केंद्र',
    'reports': 'रिपोर्ट',
    'controlCenter': 'नियंत्रण केंद्र',
    'realTimeStats': 'वास्तविक समय आँकड़े',
    
    // Common UI
    'name': 'नाम',
    'status': 'स्थिति',
    'location': 'स्थान',
    'lastUpdate': 'अंतिम अपडेट',
    'emergency': 'आपातकाल',
    'emergencyContacts': 'आपातकालीन संपर्क',
    'trackingActive': 'ट्रैकिंग सक्रिय',
    'enableTracking': 'ट्रैकिंग सक्षम करें',
    
    // Safety metrics
    'safetyScore': 'सुरक्षा स्कोर',
    'time': 'समय',
    'behavior': 'व्यवहार',
    'environment': 'पर्यावरण',
    
    // Map
    'touristMonitoring': 'पर्यटक निगरानी',
    'securityZones': 'सुरक्षा क्षेत्र',
    'completeOverview': 'पूर्ण अवलोकन',
    'mapControls': 'मानचित्र नियंत्रण',
    'filterDisplayOptions': 'प्रदर्शन विकल्प फ़िल्टर करें',
    'activeTourists': 'सक्रिय पर्यटक',
    'securityZoneStatus': 'सुरक्षा क्षेत्र स्थिति',
    'lastSeen': 'अंतिम देखा गया',
    
    // Login Page
    'digitalIndiaInitiative': 'डिजिटल इंडिया पहल',
    'govtOfIndia': 'भारत सरकार | पूर्वोत्तर क्षेत्र विकास मंत्रालय | पर्यटन विभाग',
    'poweredByAI': 'आर्टिफिशियल इंटेलिजेंस द्वारा संचालित • ब्लॉकचेन सुरक्षा • IoT सेंसर • एंड-टू-एंड एन्क्रिप्शन',
    'ministryFooter': 'पर्यटन मंत्रालय | पूर्वोत्तर भारत सरकार | डिजिटल इंडिया पहल',
    'systemDescription': 'पूर्वोत्तर भारत में पर्यटन के लिए व्यापक AI-संचालित सुरक्षा निगरानी प्रणाली जिसमें ब्लॉकचेन-आधारित डिजिटल पहचान, वास्तविक समय विसंगति पहचान, बहुभाषी आपातकालीन प्रतिक्रिया और एकीकृत सरकारी सेवाएं शामिल हैं।',
    'touristPortalTitle': 'पर्यटक पोर्टल',
    'touristPortalSubtitle': 'AI-संचालित अलर्ट और आपातकालीन प्रतिक्रिया के साथ व्यापक सुरक्षा निगरानी',
    'controlCenterTitle': 'नियंत्रण केंद्र',
    'controlCenterSubtitle': 'कानून प्रवर्तन और पर्यटन प्रशासन के लिए उन्नत निगरानी डैशबोर्ड',
    'digitalIdentityTitle': 'डिजिटल पहचान और ब्लॉकचेन सुरक्षा',
    'digitalIdentityDesc': 'अपरिवर्तनीय रिकॉर्ड के साथ सुरक्षित सत्यापन',
    'realtimeScoringTitle': 'वास्तविक समय सुरक्षा स्कोरिंग',
    'realtimeScoringDesc': 'AI-संचालित जोखिम मूल्यांकन और सिफारिशें',
    'emergencySystemTitle': 'आपातकालीन प्रतिक्रिया प्रणाली',
    'emergencySystemDesc': 'स्थान-आधारित सहायता के साथ तत्काल अलर्ट',
    'multilingualTitle': 'बहुभाषी समर्थन',
    'multilingualDesc': 'हिंदी, अंग्रेजी, असमिया, बंगाली इंटरफेस',
    'enterTouristPortal': 'पर्यटक पोर्टल में प्रवेश करें',
    'policeControlDashboard': 'पुलिस नियंत्रण डैशबोर्ड',
    'tourismAdministration': 'पर्यटन प्रशासन',
    'aiAnomalyDetection': 'AI विसंगति पहचान',
    'mlThreatId': 'मशीन लर्निंग-संचालित खतरा पहचान',
    'liveHeatMaps': 'लाइव हीट मैप्स और जियो-फेंसिंग',
    'realtimeTouristDist': 'वास्तविक समय पर्यटक वितरण और क्षेत्र निगरानी',
    'automatedEFIR': 'स्वचालित ई-एफआईआर और घटना रिपोर्टिंग',
    'digitalDoc': 'डिजिटल दस्तावेज़ीकरण और प्रतिक्रिया समन्वय',
    'resourceOptimization': 'संसाधन अनुकूलन',
    'predictiveAnalytics': 'गश्ती तैनाती के लिए भविष्यसूचक विश्लेषण',
    
    // Login
    'govtLogin': 'सरकारी लॉगिन पोर्टल',
    'selectRole': 'अपनी भूमिका चुनें',
    'admin': 'प्रशासक',
    'operator': 'संचालक',
    'responder': 'प्रतिक्रियाकर्ता',
    'welcomeToSafety': 'भारत पर्यटक सुरक्षा प्रणाली में आपका स्वागत है',
    
    // Stats and Analytics
    'totalTourists': 'कुल पर्यटक',
    'safeZone': 'सुरक्षित क्षेत्र',
    'riskZone': 'जोखिम क्षेत्र',
    'responseTime': 'प्रतिक्रिया समय',
    'systemOperational': 'सिस्टम चालू',
    'secureConnection': 'सुरक्षित कनेक्शन',
    
    // Additional UI
    'switchPortal': 'पोर्टल बदलें',
    
    // Tourist Portal Specific
    'welcome': 'स्वागत है',
    'tourist': 'पर्यटक',
    'welcomeTourist': 'स्वागत है, पर्यटक!',
    'digitalId': 'डिजिटल आईडी',
    'overallSafety': 'समग्र सुरक्षा',
    'locationSafety': 'स्थान सुरक्षा',
    'timeSafety': 'समय सुरक्षा',
    'behaviorSafety': 'व्यवहार सुरक्षा',
    'environmentalSafety': 'पर्यावरणीय सुरक्षा',
    'excellent': 'उत्कृष्ट',
    'good': 'अच्छा',
    'moderate': 'मध्यम',
    'poor': 'खराब',
    'realtimeTracking': 'रियल-टाइम ट्रैकिंग',
    'activeTracking': 'सक्रिय ट्रैकिंग',
    'trackingOff': 'ट्रैकिंग बंद',
    'localPolice': 'स्थानीय पुलिस',
    'medicalEmergency': 'चिकित्सा आपातकाल',
    'family': 'परिवार',
    'police': 'पुलिस',
    'medical': 'चिकित्सा',
    'callNow': 'अभी कॉल करें',
    'quickActions': 'त्वरित कार्य',
    'panicButton': 'पैनिक बटन',
    'reportIncident': 'घटना रिपोर्ट करें',
    'findNearestHelp': 'निकटतम सहायता खोजें',
    'shareLocation': 'स्थान साझा करें',
    'safetyTips': 'सुरक्षा सुझाव',
    'healthCheck': 'स्वास्थ्य जांच',
    'immediateAssistance': 'तत्काल सरकारी सहायता के लिए टैप करें',
    'lastUpdated': 'अंतिम अपडेट: 2 मिनट पहले',
    'blockchainSecured': 'ब्लॉकचेन सुरक्षित',
    'govtFooterFull': 'पूर्वोत्तर भारत सरकार | डिजिटल इंडिया पहल',
    'govtFooter': '© 2025 भारत सरकार | पूर्वोत्तर क्षेत्र विकास मंत्रालय',
    'emergencyHelpline': 'आपातकालीन हेल्पलाइन: 1363 | पुलिस: 100 | चिकित्सा: 108',
    'touristPortal': 'पर्यटक पोर्टल',
    'policeControl': 'पुलिस नियंत्रण केंद्र',
    'tourismAdmin': 'पर्यटन प्रशासन',
    
    // Dashboard Content
    'overview': 'अवलोकन',
    'monitoring': 'निगरानी',
    'alerts': 'अलर्ट',
    'analytics': 'विश्लेषण',
    'settings': 'सेटिंग्स',
    'profile': 'प्रोफ़ाइल',
    'notifications': 'सूचनाएं',
    'help': 'सहायता',
    'logout': 'लॉग आउट',
    
    // Status Indicators
    'online': 'ऑनलाइन',
    'offline': 'ऑफलाइन',
    'connected': 'जुड़ा हुआ',
    'disconnected': 'डिस्कनेक्ट',
    'active': 'सक्रिय',
    'inactive': 'निष्क्रिय',
    'safe': 'सुरक्षित',
    'warning': 'चेतावनी',
    'danger': 'खतरा',
    
    // Tourist App Content
    'currentLocation': 'वर्तमान स्थान',
    'safetyMetrics': 'सुरक्षा मेट्रिक्स',
    'emergencyAlert': 'आपातकालीन अलर्ट',
    'contactFamily': 'परिवार से संपर्क',
    'contactPolice': 'पुलिस से संपर्क',
    'medicalHelp': 'चिकित्सा सहायता',
    'touristHelpline': 'पर्यटक हेल्पलाइन',
    'tracking': 'ट्रैकिंग',
    'gpsSignal': 'GPS सिग्नल',
    'networkStatus': 'नेटवर्क स्थिति',
    
    // Time and Date
    'today': 'आज',
    'yesterday': 'कल',
    'lastWeek': 'पिछला सप्ताह',
    'thisMonth': 'इस महीने',
    'realTime': 'वास्तविक समय',
    'updated': 'अपडेट किया गया',
    'refreshing': 'रीफ्रेश हो रहा है',
    
    // Actions
    'view': 'देखें',
    'edit': 'संपादित करें',
    'delete': 'हटाएं',
    'save': 'सेव करें',
    'cancel': 'रद्द करें',
    'confirm': 'पुष्टि करें',
    'submit': 'जमा करें',
    'close': 'बंद करें',
    'open': 'खोलें',
    'expand': 'विस्तार करें',
    'collapse': 'छोटा करें',
    
    // Location specific
    'kazirangaNationalPark': 'काजीरंगा राष्ट्रीय उद्यान प्रवेश द्वार',
    'coordinates': '26.6593° उत्तर, 93.1716° पूर्व',
    'touristAreaSafe': 'पर्यटक क्षेत्र - सुरक्षित'
  },
  
  english: {
    // Navigation
    'dashboard': 'Dashboard',
    'liveMap': 'Live Map',
    'activeAlerts': 'Active Alerts',
    'touristMonitor': 'Tourist Monitor',
    'aiAnalytics': 'AI Analytics',
    'emergencyCenter': 'Emergency Center',
    'reports': 'Reports',
    'controlCenter': 'Control Center',
    'realTimeStats': 'Real-time Stats',
    
    // Common UI
    'name': 'Name',
    'status': 'Status',
    'location': 'Location',
    'lastUpdate': 'Last Update',
    'emergency': 'Emergency',
    'emergencyContacts': 'Emergency Contacts',
    'trackingActive': 'Tracking Active',
    'enableTracking': 'Enable Tracking',
    
    // Safety metrics
    'safetyScore': 'Safety Score',
    'time': 'Time',
    'behavior': 'Behavior',
    'environment': 'Environment',
    
    // Map
    'touristMonitoring': 'Tourist Monitoring',
    'securityZones': 'Security Zones',
    'completeOverview': 'Complete Overview',
    'mapControls': 'Map Controls',
    'filterDisplayOptions': 'Filter display options',
    'activeTourists': 'Active Tourists',
    'securityZoneStatus': 'Security Zone Status',
    'lastSeen': 'Last seen',
    
    // Login Page
    'digitalIndiaInitiative': 'Digital India Initiative',
    'govtOfIndia': 'Government of India | Ministry of Development of North Eastern Region | Department of Tourism',
    'poweredByAI': 'Powered by Artificial Intelligence • Blockchain Security • IoT Sensors • End-to-End Encryption',
    'ministryFooter': 'MINISTRY OF TOURISM | GOVERNMENT OF NORTHEAST INDIA | DIGITAL INDIA INITIATIVE',
    'systemDescription': 'Comprehensive AI-powered safety monitoring system for tourism in Northeast India including blockchain-based digital identity, real-time anomaly detection, multilingual emergency response and integrated government services.',
    'touristPortalTitle': 'Tourist Portal',
    'touristPortalSubtitle': 'Comprehensive safety monitoring with AI-powered alerts and emergency response',
    'controlCenterTitle': 'Control Center',
    'controlCenterSubtitle': 'Advanced monitoring dashboard for law enforcement and tourism administration',
    'digitalIdentityTitle': 'Digital Identity and Blockchain Security',
    'digitalIdentityDesc': 'Secure verification with immutable records',
    'realtimeScoringTitle': 'Real-time Safety Scoring',
    'realtimeScoringDesc': 'AI-powered risk assessment and recommendations',
    'emergencySystemTitle': 'Emergency Response System',
    'emergencySystemDesc': 'Instant alerts with location-based assistance',
    'multilingualTitle': 'Multilingual Support',
    'multilingualDesc': 'Hindi, English, Assamese, Bengali interface',
    'enterTouristPortal': 'Enter Tourist Portal',
    'policeControlDashboard': 'Police Control Dashboard',
    'tourismAdministration': 'Tourism Administration',
    'aiAnomalyDetection': 'AI Anomaly Detection',
    'mlThreatId': 'Machine learning-powered threat identification',
    'liveHeatMaps': 'Live Heat Maps & Geo-fencing',
    'realtimeTouristDist': 'Real-time tourist distribution and zone monitoring',
    'automatedEFIR': 'Automated E-FIR & Incident Reporting',
    'digitalDoc': 'Digital documentation and response coordination',
    'resourceOptimization': 'Resource Optimization',
    'predictiveAnalytics': 'Predictive analytics for patrol deployment',
    
    // Login
    'govtLogin': 'Government Login Portal',
    'selectRole': 'Select Your Role',
    'admin': 'Administrator',
    'operator': 'Operator',
    'responder': 'Responder',
    'welcomeToSafety': 'Welcome to India Tourist Safety System',
    
    // Stats and Analytics
    'totalTourists': 'Total Tourists',
    'safeZone': 'Safe Zone',
    'riskZone': 'Risk Zone',
    'responseTime': 'Response Time',
    'systemOperational': 'System Operational',
    'secureConnection': 'Secure Connection',
    
    // Additional UI
    'switchPortal': 'Switch Portal',
    
    // Tourist Portal Specific
    'welcome': 'Welcome',
    'tourist': 'Tourist',
    'welcomeTourist': 'Welcome, Tourist!',
    'digitalId': 'Digital ID',
    'overallSafety': 'Overall Safety',
    'locationSafety': 'Location Safety',
    'timeSafety': 'Time Safety',
    'behaviorSafety': 'Behavior Safety',
    'environmentalSafety': 'Environmental Safety',
    'excellent': 'Excellent',
    'good': 'Good',
    'moderate': 'Moderate',
    'poor': 'Poor',
    'realtimeTracking': 'Real-time Tracking',
    'activeTracking': 'Active Tracking',
    'trackingOff': 'Tracking Off',
    'localPolice': 'Local Police',
    'medicalEmergency': 'Medical Emergency',
    'family': 'Family',
    'police': 'Police',
    'medical': 'Medical',
    'callNow': 'Call Now',
    'quickActions': 'Quick Actions',
    'panicButton': 'Panic Button',
    'reportIncident': 'Report Incident',
    'findNearestHelp': 'Find Nearest Help',
    'shareLocation': 'Share Location',
    'safetyTips': 'Safety Tips',
    'healthCheck': 'Health Check',
    'immediateAssistance': 'Tap for immediate government assistance',
    'lastUpdated': 'Last updated: 2 min ago',
    'blockchainSecured': 'Blockchain secured',
    'govtFooterFull': 'GOVERNMENT OF NORTHEAST INDIA | DIGITAL INDIA INITIATIVE',
    'govtFooter': '© 2025 Government of India | Ministry of Development of North Eastern Region',
    'emergencyHelpline': 'Emergency Helpline: 1363 | Police: 100 | Medical: 108',
    'touristPortal': 'Tourist Portal',
    'policeControl': 'Police Control Center',
    'tourismAdmin': 'Tourism Administration',
    
    // Dashboard Content
    'overview': 'Overview',
    'monitoring': 'Monitoring',
    'alerts': 'Alerts',
    'analytics': 'Analytics',
    'settings': 'Settings',
    'profile': 'Profile',
    'notifications': 'Notifications',
    'help': 'Help',
    'logout': 'Logout',
    
    // Status Indicators
    'online': 'Online',
    'offline': 'Offline',
    'connected': 'Connected',
    'disconnected': 'Disconnected',
    'active': 'Active',
    'inactive': 'Inactive',
    'safe': 'Safe',
    'warning': 'Warning',
    'danger': 'Danger',
    
    // Tourist App Content
    'currentLocation': 'Current Location',
    'safetyMetrics': 'Safety Metrics',
    'emergencyAlert': 'Emergency Alert',
    'contactFamily': 'Contact Family',
    'contactPolice': 'Contact Police',
    'medicalHelp': 'Medical Help',
    'touristHelpline': 'Tourist Helpline',
    'tracking': 'Tracking',
    'gpsSignal': 'GPS Signal',
    'networkStatus': 'Network Status',
    
    // Time and Date
    'today': 'Today',
    'yesterday': 'Yesterday',
    'lastWeek': 'Last Week',
    'thisMonth': 'This Month',
    'realTime': 'Real Time',
    'updated': 'Updated',
    'refreshing': 'Refreshing',
    
    // Actions
    'view': 'View',
    'edit': 'Edit',
    'delete': 'Delete',
    'save': 'Save',
    'cancel': 'Cancel',
    'confirm': 'Confirm',
    'submit': 'Submit',
    'close': 'Close',
    'open': 'Open',
    'expand': 'Expand',
    'collapse': 'Collapse',
    
    // Location specific
    'kazirangaNationalPark': 'Kaziranga National Park Entrance Gate',
    'coordinates': '26.6593° N, 93.1716° E',
    'touristAreaSafe': 'Tourist Area - Safe'
  },
  
  bengali: {
    // Navigation
    'dashboard': 'ড্যাশবোর্ড',
    'liveMap': 'লাইভ ম্যাপ',
    'activeAlerts': 'সক্রিয় সতর্কতা',
    'touristMonitor': 'পর্যটক পর্যবেক্ষণ',
    'aiAnalytics': 'AI বিশ্লেষণ',
    'emergencyCenter': 'জরুরি কেন্দ্র',
    'reports': 'রিপোর্ট',
    'controlCenter': 'নিয়ন্ত্রণ কেন্দ্র',
    'realTimeStats': 'রিয়েল-টাইম পরিসংখ্যান',
    
    // Common UI
    'name': 'নাম',
    'status': 'অবস্থা',
    'location': 'অবস্থান',
    'lastUpdate': 'শেষ আপডেট',
    'emergency': 'জরুরি',
    'emergencyContacts': 'জরুরি যোগাযোগ',
    'trackingActive': 'ট্র্যাকিং সক্রিয়',
    'enableTracking': 'ট্র্যাকিং সক্ষম করুন',
    
    // Safety metrics
    'safetyScore': 'নিরাপত্তা স্কোর',
    'time': 'সময়',
    'behavior': 'আচরণ',
    'environment': 'পরিবেশ',
    
    // Map
    'touristMonitoring': 'পর্যটক পর্যবেক্ষণ',
    'securityZones': 'নিরাপত্তা অঞ্চল',
    'completeOverview': 'সম্পূর্ণ পর্যালোচনা',
    'mapControls': 'ম্যাপ নিয়ন্ত্রণ',
    'filterDisplayOptions': 'প্রদর্শন বিকল্প ফিল্টার করুন',
    'activeTourists': 'সক্রিয় পর্যটক',
    'securityZoneStatus': 'নিরাপত্তা অঞ্চলের অবস্থা',
    'lastSeen': 'শেষ দেখা',
    
    // Login Page
    'digitalIndiaInitiative': 'ডিজিটাল ইন্ডিয়া উদ্যোগ',
    'govtOfIndia': 'ভারত সরকার | উত্তর-পূর্ব অঞ্চল উন্নয়ন মন্ত্রণালয় | পর্যটন বিভাগ',
    'poweredByAI': 'কৃত্রিম বুদ্ধিমত্তা দ্বারা চালিত • ব্লকচেইন নিরাপত্তা • IoT সেন্সর • এন্ড-টু-এন্ড এনক্রিপশন',
    'ministryFooter': 'পর্যটন মন্ত্রণালয় | উত্তর-পূর্ব ভারত সরকার | ডিজিটাল ইন্ডিয়া উদ্যোগ',
    'systemDescription': 'উত্তর-পূর্ব ভারতে পর্যটনের জন্য ব্যাপক AI-চালিত নিরাপত্তা পর্যবেক্ষণ ব্যবস্থা যাতে ব্লকচেইন-ভিত্তিক ডিজিটাল পরিচয়, রিয়েল-টাইম অনিয়ম সনাক্তকরণ, বহুভাষিক জরুরি প্রতিক্রিয়া এবং একীভূত সরকারি সেবা অন্তর্ভুক্ত রয়েছে।',
    'touristPortalTitle': 'পর্যটক পোর্টাল',
    'touristPortalSubtitle': 'AI-চালিত সতর্কতা এবং জরুরি প্রতিক্রিয়া সহ ব্যাপক নিরাপত্তা পর্যবেক্ষণ',
    'controlCenterTitle': 'নিয়ন্ত্রণ কেন্দ্র',
    'controlCenterSubtitle': 'আইন প্রয়োগকারী এবং পর্যটন প্রশাসনের জন্য উন্নত পর্যবেক্ষণ ড্যাশবোর্ড',
    'digitalIdentityTitle': 'ডিজিটাল পরিচয় এবং ব্লকচেইন নিরাপত্তা',
    'digitalIdentityDesc': 'অপরিবর্তনীয় রেকর্ড সহ নিরাপদ যাচাইকরণ',
    'realtimeScoringTitle': 'রিয়েল-টাইম নিরাপত্তা স্কোরিং',
    'realtimeScoringDesc': 'AI-চালিত ঝুঁকি মূল্যায়ন এবং সুপারিশ',
    'emergencySystemTitle': 'জরুরি প্রতিক্রিয়া ব্যবস্থা',
    'emergencySystemDesc': 'অবস্থান-ভিত্তিক সহায়তা সহ তাৎক্ষণিক সতর্কতা',
    'multilingualTitle': 'বহুভাষিক সহায়তা',
    'multilingualDesc': 'হিন্দি, ইংরেজি, অসমিয়া, বাংলা ইন্টারফেস',
    'enterTouristPortal': 'পর্যটক পোর্টালে প্রবেশ করুন',
    'policeControlDashboard': 'পুলিশ নিয়ন্ত্রণ ড্যাশবোর্ড',
    'tourismAdministration': 'পর্যটন প্রশাসন',
    'aiAnomalyDetection': 'AI অনিয়ম সনাক্তকরণ',
    'mlThreatId': 'মেশিন লার্নিং-চালিত হুমকি সনাক্তকরণ',
    'liveHeatMaps': 'লাইভ হিট ম্যাপ এবং জিও-ফেন্সিং',
    'realtimeTouristDist': 'রিয়েল-টাইম পর্যটক বিতরণ এবং অঞ্চল পর্যবেক্ষণ',
    'automatedEFIR': 'স্বয়ংক্রিয় ই-এফআইআর এবং ঘটনা রিপোর্টিং',
    'digitalDoc': 'ডিজিটাল ডকুমেন্টেশন এবং প্রতিক্রিয়া সমন্বয়',
    'resourceOptimization': 'সম্পদ অপ্টিমাইজেশন',
    'predictiveAnalytics': 'টহল মোতায়েনের জন্য ভবিষ্যদ্বাণীমূলক বিশ্লেষণ',
    
    // Login
    'govtLogin': 'সরকারি লগইন পোর্টাল',
    'selectRole': 'আপনার ভূমিকা নির্বাচন করুন',
    'admin': 'প্রশাসক',
    'operator': 'অপারেটর',
    'responder': 'প্রতিক্রিয়াকারী',
    'welcomeToSafety': 'ভারত পর্যটক নিরাপত্তা ব্যবস্থায় স্বাগতম',
    
    // Location specific
    'kazirangaNationalPark': 'কাজিরাঙ্গা জাতীয় উদ্যান প্রবেশ দ্বার',
    'coordinates': '২৬.৬৫৯৩° উত্তর, ৯৩.১৭১৬° পূর্ব',
    'touristAreaSafe': 'পর্যটক এলাকা - নিরাপদ'
  },
  
  tamil: {
    // Navigation
    'dashboard': 'டாஷ்போர்டு',
    'liveMap': 'நேரடி வரைபடம்',
    'activeAlerts': 'செயலில் எச்சரிக்கைகள்',
    'touristMonitor': 'சுற்றுலா கண்காணிப்பு',
    'aiAnalytics': 'AI பகுப்பாய்வு',
    'emergencyCenter': 'அவசரகால மையம்',
    'reports': 'அறிக்கைகள்',
    'controlCenter': 'கட்டுப்பாட்டு மையம்',
    'realTimeStats': 'நேரத்தின் புள்ளிவிவரங்கள்',
    
    // Common UI
    'name': 'பெயர்',
    'status': 'நிலை',
    'location': 'இடம்',
    'lastUpdate': 'கடைசி புதுப்பிப்பு',
    'emergency': 'அவசரநிலை',
    'emergencyContacts': 'அவசர தொடர்புகள்',
    'trackingActive': 'கண்காணிப்பு செயலில்',
    'enableTracking': 'கண்காணிப்பை இயக்கவும்',
    
    // Safety metrics
    'safetyScore': 'பாதுகாப்பு மதிப்பெண்',
    'time': 'நேரம்',
    'behavior': 'நடத்தை',
    'environment': 'சுற்றுச்சூழல்',
    
    // Map
    'touristMonitoring': 'சுற்றுலா கண்காணிப்பு',
    'securityZones': 'பாதுகாப்பு மண்டலங்கள்',
    'completeOverview': 'முழுமையான மேலோட்டம்',
    'mapControls': 'வரைபட கட்டுப்பாடுகள்',
    'filterDisplayOptions': 'காட்சி விருப்பங்களை வடிகட்டவும்',
    'activeTourists': 'செயலில் சுற்றுலாப் பயணிகள்',
    'securityZoneStatus': 'பாதுகாப்பு மண்டல நிலை',
    'lastSeen': 'கடைசியாகப் பார்த்தது',
    
    // Login Page
    'digitalIndiaInitiative': 'டிஜிட்டல் இந்தியா முன்முயற்சி',
    'govtOfIndia': 'இந்திய அரசு | வடகிழக்கு பிராந்திய வளர்ச்சி அமைச்சகம் | சுற்றுலாத் துறை',
    'poweredByAI': 'செயற்கை நுண்ணறிவால் இயக்கப்படுகிறது • பிளாக்செயின் பாதுகாப்பு • IoT சென்சார்கள் • எண்ட்-டு-எண்ட் குறியாக்கம்',
    'ministryFooter': 'சுற்றுலா அமைச்சகம் | வடகிழக்கு இந்திய அரசு | டிஜிட்டல் இந்தியா முன்முயற்சி',
    'systemDescription': 'வடகிழக்கு இந்தியாவில் சுற்றுலாவுக்கான விரிவான AI-இயங்கும் பாதுகாப்பு கண்காணிப்பு அமைப்பு, பிளாக்செயின் அடிப்படையிலான டிஜிட்டல் அடையாளம், நேரடி அசாதாரண கண்டறிதல், பலமொழி அவசர பதில் மற்றும் ஒருங்கிணைந்த அரசாங்க சேவைகள் உள்ளிட்டவை.',
    'touristPortalTitle': 'சுற்றுலாப் பயணி போர்ட்டல்',
    'touristPortalSubtitle': 'AI-இயங்கும் எச்சரிக்கைகள் மற்றும் அவசர பதிலுடன் விரிவான பாதுகாப்பு கண்காணிப்பு',
    'controlCenterTitle': 'கட்டுப்பாட்டு மையம்',
    'controlCenterSubtitle': 'சட்ட அமலாக்கம் மற்றும் சுற்றுலா நிர்வாகத்திற்கான மேம்பட்ட கண்காணிப்பு டாஷ்போர்டு',
    'digitalIdentityTitle': 'டிஜிட்டல் அடையாளம் மற்றும் பிளாக்செயின் பாதுகாப்பு',
    'digitalIdentityDesc': 'மாற்ற முடியாத பதிவுகளுடன் பாதுகாப்பான சரிபார்ப்பு',
    'realtimeScoringTitle': 'நிகழ்நேர பாதுகாப்பு மதிப்பீடு',
    'realtimeScoringDesc': 'AI-இயங்கும் ஆபத்து மதிப்பீடு மற்றும் பரிந்துரைகள்',
    'emergencySystemTitle': 'அவசர பதில் அமைப்பு',
    'emergencySystemDesc': 'இடம் சார்ந்த உதவியுடன் உடனடி எச்சரிக்கைகள்',
    'multilingualTitle': 'பலமொழி ஆதரவு',
    'multilingualDesc': 'இந்தி, ஆங்கிலம், அசாமிய, வங்காள இடைமுகம்',
    'enterTouristPortal': 'சுற்றுலாப் பயணி போர்ட்டலில் நுழையவும்',
    'policeControlDashboard': 'போலீஸ் கட்டுப்பாட்டு டாஷ்போர்டு',
    'tourismAdministration': 'சுற்றுலா நிர்வாகம்',
    'aiAnomalyDetection': 'AI அசாதாரண கண்டறிதல்',
    'mlThreatId': 'இயந்திர கற்றல் இயங்கும் அச்சுறுத்தல் அடையாளம்',
    'liveHeatMaps': 'நேரடி வெப்ப வரைபடங்கள் & ஜியோ-ஃபென்சிங்',
    'realtimeTouristDist': 'நிகழ்நேர சுற்றுலாப் பயணி விநியோகம் மற்றும் மண்டல கண்காணிப்பு',
    'automatedEFIR': 'தானியங்கி ஈ-எஃப்ஐஆர் & சம்பவ அறிக்கையிடல்',
    'digitalDoc': 'டிஜிட்டல் ஆவணப்படுத்தல் மற்றும் பதில் ஒருங்கிணைப்பு',
    'resourceOptimization': 'வள மேம்படுத்தல்',
    'predictiveAnalytics': 'ரோந்து நிலைகளுக்கான முன்கணிப்பு பகுப்பாய்வு',
    
    // Login
    'govtLogin': 'அரசு உள்நுழைவு போர்ட்டல்',
    'selectRole': 'உங்கள் பாத்திரத்தைத் தேர்ந்தெடுக்கவும்',
    'admin': 'நிர்வாகி',
    'operator': 'செயலாளர்',
    'responder': 'பதிலளிப்பவர்',
    'welcomeToSafety': 'இந்திய சுற்றுலா பாதுகாப்பு அமைப்பில் வரவேற்கிறோம்'
  },
  
  telugu: {
    // Navigation
    'dashboard': 'డాష్‌బోర్డ్',
    'liveMap': 'లైవ్ మ్యాప్',
    'activeAlerts': 'క్రియాశీల హెచ్చరికలు',
    'touristMonitor': 'పర్యాటక పర్యవేక్షణ',
    'aiAnalytics': 'AI విశ్లేషణ',
    'emergencyCenter': 'అత్యవసర కేంద్రం',
    'reports': 'నివేదికలు',
    'controlCenter': 'నియంత్రణ కేంద్రం',
    'realTimeStats': 'నిజ-సమయ గణాంకాలు',
    
    // Common UI
    'name': 'పేరు',
    'status': 'స్థితి',
    'location': 'స్థానం',
    'lastUpdate': 'చివరి నవీకరణ',
    'emergency': 'అత్యవసరం',
    'emergencyContacts': 'అత్యవసర పరిచయాలు',
    'trackingActive': 'ట్రాకింగ్ చురుకుగా',
    'enableTracking': 'ట్రాకింగ్ ప్రారంభించండి',
    
    // Safety metrics
    'safetyScore': 'భద్రతా స్కోర్',
    'time': 'సమయం',
    'behavior': 'ప్రవర్తన',
    'environment': 'పర్యావరణం',
    
    // Map
    'touristMonitoring': 'పర్యాటక పర్యవేక్షణ',
    'securityZones': 'భద్రతా మండలాలు',
    'completeOverview': 'పూర్తి అవలోకనం',
    'mapControls': 'మ్యాప్ నియంత్రణలు',
    'filterDisplayOptions': 'ప్రదర్శన ఎంపికలను ఫిల్టర్ చేయండి',
    'activeTourists': 'క్రియాశీల పర్యాటకులు',
    'securityZoneStatus': 'భద్రతా మండల స్థితి',
    'lastSeen': 'చివరిసారి చూసినది',
    
    // Login Page
    'digitalIndiaInitiative': 'డిజిటల్ ఇండియా కార్యక్రమం',
    'govtOfIndia': 'భారత ప్రభుత్వం | ఈశాన్య ప్రాంత అభివృద్ధి మంత్రిత్వ శాఖ | పర్యాటక శాఖ',
    'poweredByAI': 'కృత్రిమ మేధస్సుతో నడిచే • బ్లాక్‌చెయిన్ భద్రత • IoT సెన్సార్లు • ఎండ్-టు-ఎండ్ ఎన్‌క్రిప్షన్',
    'ministryFooter': 'పర్యాటక మంత్రిత్వ శాఖ | ఈశాన్య భారత ప్రభుత్వం | డిజిటల్ ఇండియా కార్యక్రమం',
    'systemDescription': 'ఈశాన్య భారతంలో పర్యాటకం కోసం సమగ్ర AI-నడిచే భద్రతా పర్యవేక్షణ వ్యవస్థ, బ్లాక్‌చెయిన్ ఆధారిత డిజిటల్ గుర్తింపు, నిజ-సమయ అసాధారణ గుర్తింపు, బహుభాషా అత్యవసర ప్రతిస్పందన మరియు సమీకృత ప్రభుత్వ సేవలతో సహా.',
    'touristPortalTitle': 'పర్యాటక పోర్టల్',
    'touristPortalSubtitle': 'AI-నడిచే హెచ్చరికలు మరియు అత్యవసర ప్రతిస్పందనతో సమగ్ర భద్రతా పర్యవేక్షణ',
    'controlCenterTitle': 'నియంత్రణ కేంద్రం',
    'controlCenterSubtitle': 'చట్ట అమలు మరియు పర్యాటక పరిపాలన కోసం అధునాతన పర్యవేక్షణ డాష్‌బోర్డ్',
    'digitalIdentityTitle': 'డిజిటల్ గుర్తింపు మరియు బ్లాక్‌చెయిన్ భద్రత',
    'digitalIdentityDesc': 'మార్చలేని రికార్డులతో సురక్షిత ధృవీకరణ',
    'realtimeScoringTitle': 'నిజ-సమయ భద్రతా స్కోరింగ్',
    'realtimeScoringDesc': 'AI-నడిచే ప్రమాద అంచనా మరియు సిఫార్సులు',
    'emergencySystemTitle': 'అత్యవసర ప్రతిస్పందన వ్యవస్థ',
    'emergencySystemDesc': 'స్థాన-ఆధారిత సహాయంతో తక్షణ హెచ్చరికలు',
    'multilingualTitle': 'బహుభాషా మద్దతు',
    'multilingualDesc': 'హిందీ, ఇంగ్లీష్, అస్సామీస్, బెంగాలీ ఇంటర్‌ఫేస్',
    'enterTouristPortal': 'పర్యాటక పోర్టల్‌లోకి ప్రవేశించండి',
    'policeControlDashboard': 'పోలీస్ నియంత్రణ డాష్‌బోర్డ్',
    'tourismAdministration': 'పర్యాటక పరిపాలన',
    'aiAnomalyDetection': 'AI అసాధారణ గుర్తింపు',
    'mlThreatId': 'మెషిన్ లెర్నింగ్-నడిచే ముప్పు గుర్తింపు',
    'liveHeatMaps': 'లైవ్ హీట్ మ్యాప్స్ & జియో-ఫెన్సింగ్',
    'realtimeTouristDist': 'నిజ-సమయ పర్యాటక పంపిణీ మరియు జోన్ పర్యవేక్షణ',
    'automatedEFIR': 'ఆటోమేటెడ్ ఇ-ఎఫ్ఐఆర్ & ఘటనా రిపోర్టింగ్',
    'digitalDoc': 'డిజిటల్ డాక్యుమెంటేషన్ మరియు ప్రతిస్పందన సమన్వయం',
    'resourceOptimization': 'వనరుల అనుకూలీకరణ',
    'predictiveAnalytics': 'పెట్రోలింగ్ మోహరింపు కోసం అంచనా విశ్లేషణలు',
    
    // Login
    'govtLogin': 'ప్రభుత్వ లాగిన్ పోర్టల్',
    'selectRole': 'మీ పాత్రను ఎంచుకోండి',
    'admin': 'నిర్వాహకుడు',
    'operator': 'ఆపరేటర్',
    'responder': 'ప్రతిస్పందనకర్త',
    'welcomeToSafety': 'భారత పర్యాటక భద్రతా వ్యవస్థకు స్వాగతం'
  },
  
  gujarati: {
    // Navigation
    'dashboard': 'ડેશબોર્ડ',
    'liveMap': 'લાઇવ મેપ',
    'activeAlerts': 'સક્રિય ચેતવણીઓ',
    'touristMonitor': 'પર્યટક મોનિટરિંગ',
    'aiAnalytics': 'AI વિશ્લેષણ',
    'emergencyCenter': 'કટોકટી કેન્દ્ર',
    'reports': 'રિપોર્ટ્સ',
    'controlCenter': 'નિયંત્રણ કેન્દ્ર',
    'realTimeStats': 'વાસ્તવિક સમયના આંકડા',
    
    // Common UI
    'name': 'નામ',
    'status': 'સ્થિતિ',
    'location': 'સ્થાન',
    'lastUpdate': 'છેલ્લું અપડેટ',
    'emergency': 'કટોકટી',
    'emergencyContacts': 'કટોકટીના સંપર્કો',
    'trackingActive': 'ટ્રેકિંગ સક્રિય',
    'enableTracking': 'ટ્રેકિંગ સક્ષમ કરો',
    
    // Safety metrics
    'safetyScore': 'સલામતી સ્કોર',
    'time': 'સમય',
    'behavior': 'વર્તન',
    'environment': 'પર્યાવરણ',
    
    // Map
    'touristMonitoring': 'પર્યટક મોનિટરિંગ',
    'securityZones': 'સુરક્ષા ક્ષેત્રો',
    'completeOverview': 'સંપૂર્ણ અવલોકન',
    'mapControls': 'મેપ નિયંત્રણો',
    'filterDisplayOptions': 'ડિસ્પ્લે વિકલ્પો ફિલ્ટર કરો',
    'activeTourists': 'સક્રિય પર્યટકો',
    'securityZoneStatus': 'સુરક્ષા ક્ષેત્રની સ્થિતિ',
    'lastSeen': 'છેલ્લે જોવામાં આવ્યું',
    
    // Login Page
    'digitalIndiaInitiative': 'ડિજિટલ ઇન્ડિયા પહેલ',
    'govtOfIndia': 'ભારત સરકાર | ઉત્તર-પૂર્વ ક્ષેત્રીય વિકાસ મંત્રાલય | પર્યટન વિભાગ',
    'poweredByAI': 'આર્ટિફિશિયલ ઇન્ટેલિજન્સ દ્વારા સંચાલિત • બ્લોકચેઇન સુરક્ષા • IoT સેન્સર્સ • એન્ડ-ટુ-એન્ડ એન્ક્રિપ્શન',
    'ministryFooter': 'પર્યટન મંત્રાલય | ઉત્તર-પૂર્વ ભારત સરકાર | ડિજિટલ ઇન્ડિયા પહેલ',
    'systemDescription': 'ઉત્તર-પૂર્વ ભારતમાં પર્યટન માટે વ્યાપક AI-સંચાલિત સુરક્ષા દેખરેખ સિસ્ટમ જેમાં બ્લોકચેઇન-આધારિત ડિજિટલ ઓળખ, રિયલ-ટાઇમ વિસંગતતા ઓળખ, બહુભાષી કટોકટી પ્રતિસાદ અને સંકલિત સરકારી સેવાઓ શામિલ છે.',
    'touristPortalTitle': 'પર્યટક પોર્ટલ',
    'touristPortalSubtitle': 'AI-સંચાલિત અલર્ટ્સ અને કટોકટી પ્રતિસાદ સાથે વ્યાપક સુરક્ષા દેખરેખ',
    'controlCenterTitle': 'નિયંત્રણ કેન્દ્ર',
    'controlCenterSubtitle': 'કાયદા અમલીકરણ અને પર્યટન વહીવટ માટે અદ્યતન દેખરેખ ડેશબોર્ડ',
    'digitalIdentityTitle': 'ડિજિટલ ઓળખ અને બ્લોકચેઇન સુરક્ષા',
    'digitalIdentityDesc': 'અપરિવર્તનીય રેકોર્ડ્સ સાથે સુરક્ષિત સત્યાપન',
    'realtimeScoringTitle': 'રિયલ-ટાઇમ સુરક્ષા સ્કોરિંગ',
    'realtimeScoringDesc': 'AI-સંચાલિત જોખમ મૂલ્યાંકન અને ભલામણો',
    'emergencySystemTitle': 'કટોકટી પ્રતિસાદ સિસ્ટમ',
    'emergencySystemDesc': 'સ્થાન-આધારિત સહાય સાથે તાત્કાલિક અલર્ટ્સ',
    'multilingualTitle': 'બહુભાષી સપોર્ટ',
    'multilingualDesc': 'હિન્દી, અંગ્રેજી, આસામી, બંગાળી ઇન્ટરફેસ',
    'enterTouristPortal': 'પર્યટક પોર્ટલમાં પ્રવેશ કરો',
    'policeControlDashboard': 'પોલીસ નિયંત્રણ ડેશબોર્ડ',
    'tourismAdministration': 'પર્યટન વહીવટ',
    'aiAnomalyDetection': 'AI વિસંગતતા ઓળખ',
    'mlThreatId': 'મશીન લર્નિંગ-સંચાલિત ખતરો ઓળખ',
    'liveHeatMaps': 'લાઇવ હીટ મેપ્સ & જિયો-ફેન્સિંગ',
    'realtimeTouristDist': 'રિયલ-ટાઇમ પર્યટક વિતરણ અને ઝોન દેખરેખ',
    'automatedEFIR': 'ઓટોમેટેડ ઇ-એફઆઈઆર & ઘટના રિપોર્ટિંગ',
    'digitalDoc': 'ડિજિટલ દસ્તાવેજીકરણ અને પ્રતિસાદ સંકલન',
    'resourceOptimization': 'સંસાધન ઑપ્ટિમાઇઝેશન',
    'predictiveAnalytics': 'પેટ્રોલિંગ જમાવટ માટે આગાહીપરક વિશ્લેષણ',
    
    // Login
    'govtLogin': 'સરકારી લોગિન પોર્ટલ',
    'selectRole': 'તમારી ભૂમિકા પસંદ કરો',
    'admin': 'વહીવટકર્તા',
    'operator': 'ઓપરેટર',
    'responder': 'પ્રતિભાવકર્તા',
    'welcomeToSafety': 'ભારત પર્યટક સુરક્ષા સિસ્ટમમાં આપનું સ્વાગત છે',
    
    // Location specific
    'kazirangaNationalPark': 'કાઝીરંગા રાષ્ટ્રીય ઉદ્યાન પ્રવેશ દ્વાર',
    'coordinates': '૨૬.૬૫૯૩° ઉત્તર, ૯૩.૧૭૧૬° પૂર્વ',
    'touristAreaSafe': 'પર્યટક વિસ્તાર - સુરક્ષિત'
  },
  
  marathi: {
    // Navigation
    'dashboard': 'डॅशबोर्ड',
    'liveMap': 'थेट नकाशा',
    'activeAlerts': 'सक्रिय अलर्ट',
    'touristMonitor': 'पर्यटक निरीक्षण',
    'aiAnalytics': 'AI विश्लेषण',
    'emergencyCenter': 'आपत्कालीन केंद्र',
    'reports': 'अहवाल',
    'controlCenter': 'नियंत्रण केंद्र',
    'realTimeStats': 'वास्तविक वेळेतील आकडेवारी',
    
    // Common UI
    'name': 'नाव',
    'status': 'स्थिती',
    'location': 'स्थान',
    'lastUpdate': 'शेवटचे अपडेट',
    'emergency': 'आपत्कालीन',
    'emergencyContacts': 'आपत्कालीन संपर्क',
    'trackingActive': 'ट्रॅकिंग सक्रिय',
    'enableTracking': 'ट्रॅकिंग सक्षम करा',
    
    // Safety metrics
    'safetyScore': 'सुरक्षा स्कोअर',
    'time': 'वेळ',
    'behavior': 'वागणूक',
    'environment': 'पर्यावरण',
    
    // Map
    'touristMonitoring': 'पर्यटक निरीक्षण',
    'securityZones': 'सुरक्षा क्षेत्र',
    'completeOverview': 'संपूर्ण विहंगावलोकन',
    'mapControls': 'नकाशा नियंत्रणे',
    'filterDisplayOptions': 'प्रदर्शन पर्याय फिल्टर करा',
    'activeTourists': 'सक्रिय पर्यटक',
    'securityZoneStatus': 'सुरक्षा क्षेत्राची स्थिती',
    'lastSeen': 'शेवटचे दिसले',
    
    // Login Page
    'digitalIndiaInitiative': 'डिजिटल इंडिया उपक्रम',
    'govtOfIndia': 'भारत सरकार | ईशान्य प्रादेशिक विकास मंत्रालय | पर्यटन विभाग',
    'poweredByAI': 'कृत्रिम बुद्धिमत्तेद्वारे चालवले • ब्लॉकचेन सुरक्षा • IoT सेन्सर • एन्ड-टू-एन्ड एन्क्रिप्शन',
    'ministryFooter': 'पर्यटन मंत्रालय | ईशान्य भारत सरकार | डिजिटल इंडिया उपक्रम',
    'systemDescription': 'ईशान्य भारतातील पर्यटनासाठी व्यापक AI-चालित सुरक्षा निरीक्षण प्रणाली ज्यामध्ये ब्लॉकचेन-आधारित डिजिटल ओळख, रिअल-टाइम विसंगती ओळखणे, बहुभाषिक आपत्कालीन प्रतिसाद आणि एकीकृत सरकारी सेवा समाविष्ट आहेत.',
    'touristPortalTitle': 'पर्यटक पोर्टल',
    'touristPortalSubtitle': 'AI-चालित अलर्ट आणि आपत्कालीन प्रतिसादासह व्यापक सुरक्षा निरीक्षण',
    'controlCenterTitle': 'नियंत्रण केंद्र',
    'controlCenterSubtitle': 'कायदा अंमलबजावणी आणि पर्यटन प्रशासनासाठी प्रगत निरीक्षण डॅशबोर्ड',
    'digitalIdentityTitle': 'डिजिटल ओळख आणि ब्लॉकचेन सुरक्षा',
    'digitalIdentityDesc': 'अपरिवर्तनीय रेकॉर्डसह सुरक्षित सत्यापन',
    'realtimeScoringTitle': 'रिअल-टाइम सुरक्षा स्कोरिंग',
    'realtimeScoringDesc': 'AI-चालित जोखीम मूल्यांकन आणि शिफारसी',
    'emergencySystemTitle': 'आपत्कालीन प्रतिसाद प्रणाली',
    'emergencySystemDesc': 'स्थान-आधारित सहाय्यासह तत्काल अलर्ट',
    'multilingualTitle': 'बहुभाषिक समर्थन',
    'multilingualDesc': 'हिंदी, इंग्रजी, आसामी, बंगाली इंटरफेस',
    'enterTouristPortal': 'पर्यटक पोर्टलमध्ये प्रवेश करा',
    'policeControlDashboard': 'पोलिस नियंत्रण डॅशबोर्ड',
    'tourismAdministration': 'पर्यटन प्रशासन',
    'aiAnomalyDetection': 'AI विसंगती ओळखणे',
    'mlThreatId': 'मशिन लर्निंग-चालित धोका ओळखणे',
    'liveHeatMaps': 'लाइव्ह हीट मॅप्स आणि जिओ-फेन्सिंग',
    'realtimeTouristDist': 'रिअल-टाइम पर्यटक वितरण आणि झोन निरीक्षण',
    'automatedEFIR': 'स्वयंचलित ई-एफआयआर आणि घटना अहवाल',
    'digitalDoc': 'डिजिटल दस्तऐवजीकरण आणि प्रतिसाद समन्वय',
    'resourceOptimization': 'संसाधन अनुकूलन',
    'predictiveAnalytics': 'गस्त तैनातीसाठी अंदाजित विश्लेषणे',
    
    // Login
    'govtLogin': 'सरकारी लॉगिन पोर्टल',
    'selectRole': 'तुमची भूमिका निवडा',
    'admin': 'प्रशासक',
    'operator': 'ऑपरेटर',
    'responder': 'प्रतिसादकर्ता',
    'welcomeToSafety': 'भारत पर्यटक सुरक्षा प्रणालीमध्ये तुमचे स्वागत आहे',
    
    // Location specific
    'kazirangaNationalPark': 'काझीरंगा राष्ट्रीय उद्यान प्रवेश द्वार',
    'coordinates': '२६.६५९३° उत्तर, ९३.१७१६° पूर्व',
    'touristAreaSafe': 'पर्यटक क्षेत्र - सुरक्षित'
  },
  
  punjabi: {
    // Navigation
    'dashboard': 'ਡੈਸ਼ਬੋਰਡ',
    'liveMap': 'ਲਾਈਵ ਨਕਸ਼ਾ',
    'activeAlerts': 'ਸਰਗਰਮ ਚੇਤਾਵਨੀਆਂ',
    'touristMonitor': 'ਸੈਲਾਨੀ ਨਿਗਰਾਨੀ',
    'aiAnalytics': 'AI ਵਿਸ਼ਲੇਸ਼ਣ',
    'emergencyCenter': 'ਐਮਰਜੈਂਸੀ ਸੈਂਟਰ',
    'reports': 'ਰਿਪੋਰਟਾਂ',
    'controlCenter': 'ਨਿਯੰਤਰਣ ਕੇਂਦਰ',
    'realTimeStats': 'ਅਸਲ ਸਮੇਂ ਦੇ ਅੰਕੜੇ',
    
    // Common UI
    'name': 'ਨਾਮ',
    'status': 'ਸਥਿਤੀ',
    'location': 'ਸਥਾਨ',
    'lastUpdate': 'ਆਖਰੀ ਅਪਡੇਟ',
    'emergency': 'ਐਮਰਜੈਂਸੀ',
    'emergencyContacts': 'ਐਮਰਜੈਂਸੀ ਸੰਪਰਕ',
    'trackingActive': 'ਟਰੈਕਿੰਗ ਸਰਗਰਮ',
    'enableTracking': 'ਟਰੈਕਿੰਗ ਸਮਰੱਥ ਕਰੋ',
    
    // Safety metrics
    'safetyScore': 'ਸੁਰੱਖਿਆ ਸਕੋਰ',
    'time': 'ਸਮਾਂ',
    'behavior': 'ਵਿਵਹਾਰ',
    'environment': 'ਵਾਤਾਵਰਣ',
    
    // Map
    'touristMonitoring': 'ਸੈਲਾਨੀ ਨਿਗਰਾਨੀ',
    'securityZones': 'ਸੁਰੱਖਿਆ ਖੇਤਰ',
    'completeOverview': 'ਸੰਪੂਰਨ ਜਾਇਜ਼ਾ',
    'mapControls': 'ਨਕਸ਼ਾ ਨਿਯੰਤਰਣ',
    'filterDisplayOptions': 'ਡਿਸਪਲੇ ਵਿਕਲਪ ਫਿਲਟਰ ਕਰੋ',
    'activeTourists': 'ਸਰਗਰਮ ਸੈਲਾਨੀ',
    'securityZoneStatus': 'ਸੁਰੱਖਿਆ ਖੇਤਰ ਦੀ ਸਥਿਤੀ',
    'lastSeen': 'ਆਖਰੀ ਵਾਰ ਦਿਖਿਆ',
    
    // Login Page
    'digitalIndiaInitiative': 'ਡਿਜੀਟਲ ਇੰਡੀਆ ਪਹਿਲਕਦਮੀ',
    'govtOfIndia': 'ਭਾਰਤ ਸਰਕਾਰ | ਉੱਤਰ-ਪੂਰਬੀ ਖੇਤਰੀ ਵਿਕਾਸ ਮੰਤਰਾਲਾ | ਸੈਰ-ਸਪਾਟਾ ਵਿਭਾਗ',
    'poweredByAI': 'ਆਰਟੀਫੀਸ਼ੀਅਲ ਇੰਟੈਲੀਜੈਂਸ ਦੁਆਰਾ ਸੰਚਾਲਿਤ • ਬਲਾਕਚੇਨ ਸੁਰੱਖਿਆ • IoT ਸੈਂਸਰ • ਐਂਡ-ਟੂ-ਐਂਡ ਐਨਕ੍ਰਿਪਸ਼ਨ',
    'ministryFooter': 'ਸੈਰ-ਸਪਾਟਾ ਮੰਤਰਾਲਾ | ਉੱਤਰ-ਪੂਰਬੀ ਭਾਰਤ ਸਰਕਾਰ | ਡਿਜੀਟਲ ਇੰਡੀਆ ਪਹਿਲਕਦਮੀ',
    'systemDescription': 'ਉੱਤਰ-ਪੂਰਬੀ ਭਾਰਤ ਵਿੱਚ ਸੈਰ-ਸਪਾਟੇ ਲਈ ਵਿਆਪਕ AI-ਸੰਚਾਲਿਤ ਸੁਰੱਖਿਆ ਨਿਗਰਾਨੀ ਸਿਸਟਮ ਜਿਸ ਵਿੱਚ ਬਲਾਕਚੇਨ-ਅਧਾਰਿਤ ਡਿਜੀਟਲ ਪਛਾਣ, ਰੀਅਲ-ਟਾਈਮ ਅਸਧਾਰਨਤਾ ਪਛਾਣ, ਬਹੁਭਾਸ਼ੀ ਐਮਰਜੈਂਸੀ ਰਿਸਪਾਂਸ ਅਤੇ ਇਕੀਕ੍ਰਿਤ ਸਰਕਾਰੀ ਸੇਵਾਵਾਂ ਸ਼ਾਮਲ ਹਨ।',
    'touristPortalTitle': 'ਸੈਲਾਨੀ ਪੋਰਟਲ',
    'touristPortalSubtitle': 'AI-ਸੰਚਾਲਿਤ ਅਲਰਟ ਅਤੇ ਐਮਰਜੈਂਸੀ ਰਿਸਪਾਂਸ ਦੇ ਨਾਲ ਵਿਆਪਕ ਸੁਰੱਖਿਆ ਨਿਗਰਾਨੀ',
    'controlCenterTitle': 'ਨਿਯੰਤਰਣ ਕੇਂਦਰ',
    'controlCenterSubtitle': 'ਕਾਨੂੰਨ ਲਾਗੂਕਰਨ ਅਤੇ ਸੈਰ-ਸਪਾਟਾ ਪ੍ਰਸ਼ਾਸਨ ਲਈ ਉੱਨਤ ਨਿਗਰਾਨੀ ਡੈਸ਼ਬੋਰਡ',
    'digitalIdentityTitle': 'ਡਿਜੀਟਲ ਪਛਾਣ ਅਤੇ ਬਲਾਕਚੇਨ ਸੁਰੱਖਿਆ',
    'digitalIdentityDesc': 'ਅਟੱਲ ਰਿਕਾਰਡਾਂ ਦੇ ਨਾਲ ਸੁਰੱਖਿਤ ਤਸਦੀਕ',
    'realtimeScoringTitle': 'ਰੀਅਲ-ਟਾਈਮ ਸੁਰੱਖਿਆ ਸਕੋਰਿੰਗ',
    'realtimeScoringDesc': 'AI-ਸੰਚਾਲਿਤ ਜੋਖਿਮ ਮੁਲਾਂਕਣ ਅਤੇ ਸਿਫਾਰਸ਼ਾਂ',
    'emergencySystemTitle': 'ਐਮਰਜੈਂਸੀ ਰਿਸਪਾਂਸ ਸਿਸਟਮ',
    'emergencySystemDesc': 'ਸਥਾਨ-ਅਧਾਰਿਤ ਸਹਾਇਤਾ ਦੇ ਨਾਲ ਤੁਰੰਤ ਅਲਰਟ',
    'multilingualTitle': 'ਬਹੁਭਾਸ਼ੀ ਸਹਾਇਤਾ',
    'multilingualDesc': 'ਹਿੰਦੀ, ਅੰਗਰੇਜ਼ੀ, ਅਸਮੀਆ, ਬੰਗਾਲੀ ਇੰਟਰਫੇਸ',
    'enterTouristPortal': 'ਸੈਲਾਨੀ ਪੋਰਟਲ ਵਿੱਚ ਦਾਖਲ ਹੋਵੋ',
    'policeControlDashboard': 'ਪੁਲਿਸ ਨਿਯੰਤਰਣ ਡੈਸ਼ਬੋਰਡ',
    'tourismAdministration': 'ਸੈਰ-ਸਪਾਟਾ ਪ੍ਰਸ਼ਾਸਨ',
    'aiAnomalyDetection': 'AI ਅਸਧਾਰਨਤਾ ਪਛਾਣ',
    'mlThreatId': 'ਮਸ਼ੀਨ ਲਰਨਿੰਗ-ਸੰਚਾਲਿਤ ਖਤਰਾ ਪਛਾਣ',
    'liveHeatMaps': 'ਲਾਈਵ ਹੀਟ ਮੈਪਸ ਅਤੇ ਜਿਓ-ਫੈਂਸਿੰਗ',
    'realtimeTouristDist': 'ਰੀਅਲ-ਟਾਈਮ ਸੈਲਾਨੀ ਵੰਡ ਅਤੇ ਜ਼ੋਨ ਨਿਗਰਾਨੀ',
    'automatedEFIR': 'ਆਟੋਮੈਟਿਡ ਈ-ਐਫਆਈਆਰ ਅਤੇ ਘਟਨਾ ਰਿਪੋਰਟਿੰਗ',
    'digitalDoc': 'ਡਿਜੀਟਲ ਦਸਤਾਵੇਜ਼ੀਕਰਨ ਅਤੇ ਜਵਾਬੀ ਤਾਲਮੇਲ',
    'resourceOptimization': 'ਸਰੋਤ ਅਨੁਕੂਲਨ',
    'predictiveAnalytics': 'ਗਸ਼ਤ ਤੈਨਾਤੀ ਲਈ ਭਵਿੱਖਬਾਣੀ ਵਿਸ਼ਲੇਸ਼ਣ',
    
    // Login
    'govtLogin': 'ਸਰਕਾਰੀ ਲਾਗਇਨ ਪੋਰਟਲ',
    'selectRole': 'ਆਪਣੀ ਭੂਮਿਕਾ ਚੁਣੋ',
    'admin': 'ਪ੍ਰਸ਼ਾਸਕ',
    'operator': 'ਆਪਰੇਟਰ',
    'responder': 'ਜਵਾਬਦੇਹ',
    'welcomeToSafety': 'ਭਾਰਤ ਸੈਲਾਨੀ ਸੁਰੱਖਿਆ ਪ੍ਰਣਾਲੀ ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ'
  },
  
  assamese: {
    // Navigation
    'dashboard': 'ডেছব\'ৰ্ড',
    'liveMap': 'লাইভ মেপ',
    'activeAlerts': 'সক্ৰিয় সতৰ্কবাণী',
    'touristMonitor': 'পৰ্যটক নিৰীক্ষণ',
    'aiAnalytics': 'AI বিশ্লেষণ',
    'emergencyCenter': 'জৰুৰীকালীন কেন্দ্ৰ',
    'reports': 'প্ৰতিবেদন',
    'controlCenter': 'নিয়ন্ত্ৰণ কেন্দ্ৰ',
    'realTimeStats': 'প্ৰকৃত সময়ৰ পৰিসংখ্যা',
    
    // Common UI
    'name': 'নাম',
    'status': 'অৱস্থা',
    'location': 'স্থান',
    'lastUpdate': 'শেষ আপডেট',
    'emergency': 'জৰুৰীকালীন',
    'emergencyContacts': 'জৰুৰীকালীন সম্পৰ্ক',
    'trackingActive': 'ট্ৰেকিং সক্ৰিয়',
    'enableTracking': 'ট্ৰেকিং সক্ষম কৰক',
    
    // Safety metrics
    'safetyScore': 'সুৰক্ষা স্কোৰ',
    'time': 'সময়',
    'behavior': 'আচৰণ',
    'environment': 'পৰিৱেশ',
    
    // Map
    'touristMonitoring': 'পৰ্যটক নিৰীক্ষণ',
    'securityZones': 'সুৰক্ষা অঞ্চল',
    'completeOverview': 'সম্পূৰ্ণ চমুৱা',
    'mapControls': 'মেপ নিয়ন্ত্ৰণ',
    'filterDisplayOptions': 'প্ৰদৰ্শন বিকল্প ফিল্টাৰ কৰক',
    'activeTourists': 'সক্ৰিয় পৰ্যটক',
    'securityZoneStatus': 'সুৰক্ষা অঞ্চলৰ অৱস্থা',
    'lastSeen': 'শেষ দেখা',
    
    // Login Page
    'digitalIndiaInitiative': 'ডিজিটেল ইণ্ডিয়া পহল',
    'govtOfIndia': 'ভাৰত চৰকাৰ | উত্তৰ-পূৱ অঞ্চলীয় উন্নয়ন মন্ত্ৰালয় | পৰ্যটন বিভাগ',
    'poweredByAI': 'কৃত্ৰিম বুদ্ধিমত্তাৰ দ্বাৰা চালিত • ব্লকচেইন সুৰক্ষা • IoT চেন্সৰ • এণ্ড-টু-এণ্ড এনক্ৰিপশ্বন',
    'ministryFooter': 'পৰ্যটন মন্ত্ৰালয় | উত্তৰ-পূৱ ভাৰত চৰকাৰ | ডিজিটেল ইণ্ডিয়া পহল',
    'systemDescription': 'উত্তৰ-পূৱ ভাৰতত পৰ্যটনৰ বাবে ব্যাপক AI-চালিত সুৰক্ষা নিৰীক্ষণ ব্যৱস্থা য\'ত ব্লকচেইন-ভিত্তিক ডিজিটেল পৰিচয়, ৰিয়েল-টাইম অস্বাভাৱিকতা চিনাক্তকৰণ, বহুভাষিক জৰুৰীকালীন সঁহাৰি আৰু একীভূত চৰকাৰী সেৱা অন্তৰ্ভুক্ত।',
    'touristPortalTitle': 'পৰ্যটক পৰ্টেল',
    'touristPortalSubtitle': 'AI-চালিত সতৰ্কতা আৰু জৰুৰীকালীন সঁহাৰিৰ সৈতে ব্যাপক সুৰক্ষা নিৰীক্ষণ',
    'controlCenterTitle': 'নিয়ন্ত্ৰণ কেন্দ্ৰ',
    'controlCenterSubtitle': 'আইন প্ৰয়োগকাৰী আৰু পৰ্যটন প্ৰশাসনৰ বাবে উন্নত নিৰীক্ষণ ডেশ্ববৰ্ড',
    'digitalIdentityTitle': 'ডিজিটেল পৰিচয় আৰু ব্লকচেইন সুৰক্ষা',
    'digitalIdentityDesc': 'অপৰিৱৰ্তনীয় ৰেকৰ্ডৰ সৈতে সুৰক্ষিত সত্যাপন',
    'realtimeScoringTitle': 'ৰিয়েল-টাইম সুৰক্ষা স্কোৰিং',
    'realtimeScoringDesc': 'AI-চালিত বিপদ মূল্যায়ন আৰু পৰামৰ্শ',
    'emergencySystemTitle': 'জৰুৰীকালীন সঁহাৰি ব্যৱস্থা',
    'emergencySystemDesc': 'স্থান-ভিত্তিক সহায়তাৰ সৈতে তাৎক্ষণিক সতৰ্কতা',
    'multilingualTitle': 'বহুভাষিক সমৰ্থন',
    'multilingualDesc': 'হিন্দী, ইংৰাজী, অসমীয়া, বাংলা ইণ্টাৰফেচ',
    'enterTouristPortal': 'পৰ্যটক পৰ্টেলত প্ৰৱেশ কৰক',
    'policeControlDashboard': 'আৰক্ষী নিয়ন্ত্ৰণ ডেশ্ববৰ্ড',
    'tourismAdministration': 'পৰ্যটন প্ৰশাসন',
    'aiAnomalyDetection': 'AI অস্বাভাৱিকতা চিনাক্তকৰণ',
    'mlThreatId': 'মেশ্বিন লাৰ্নিং-চালিত ভাবুকি চিনাক্তকৰণ',
    'liveHeatMaps': 'লাইভ হিট মেপ আৰু জিঅ\'-ফেন্সিং',
    'realtimeTouristDist': 'ৰিয়েল-টাইম পৰ্যটক বিতৰণ আৰু অঞ্চল নিৰীক্ষণ',
    'automatedEFIR': 'স্বয়ংক্ৰিয় ই-এফআইআৰ আৰু ঘটনা প্ৰতিবেদন',
    'digitalDoc': 'ডিজিটেল নথিকৰণ আৰু সঁহাৰি সমন্বয়',
    'resourceOptimization': 'সম্পদ অনুকূলন',
    'predictiveAnalytics': 'পেট্ৰোলিং নিয়োগৰ বাবে ভৱিষ্যদ্বাণীমূলক বিশ্লেষণ',
    
    // Login
    'govtLogin': 'চৰকাৰী লগইন পৰ্টেল',
    'selectRole': 'আপোনাৰ ভূমিকা নিৰ্বাচন কৰক',
    'admin': 'প্ৰশাসক',
    'operator': 'অপাৰেটৰ',
    'responder': 'সঁহাৰিদাতা',
    'welcomeToSafety': 'ভাৰত পৰ্যটক সুৰক্ষা প্ৰণালীলৈ আপোনাক স্বাগতম'
  },
  
  manipuri: {
    // Navigation
    'dashboard': 'ডেছব\'ৰ্ড',
    'liveMap': 'লাইভ মেপ',
    'activeAlerts': 'চং হোৎনা চেতেন্নবা',
    'touristMonitor': 'ট\'ৰিষ্ট নিৰীক্ষণ',
    'aiAnalytics': 'AI এনেলিটিক্স',
    'emergencyCenter': 'ইমৰ্জেন্সি সেন্টৰ',
    'reports': 'ৰিপ\'ৰ্ট',
    'controlCenter': 'কন্ট্ৰোল সেন্টৰ',
    'realTimeStats': 'ৰিয়েল টাইম স্টেট',
    
    // Common UI
    'name': 'মিং',
    'status': 'অৱস্থা',
    'location': 'মফম',
    'lastUpdate': 'অৰোৎপা আপডেট',
    'emergency': 'ইমৰ্জেন্সি',
    'emergencyContacts': 'ইমৰ্জেন্সি কনটেক্ট',
    'trackingActive': 'ট্ৰেকিং চলদুনা',
    'enableTracking': 'ট্ৰেকিং হৌগদবনি',
    
    // Safety metrics
    'safetyScore': 'সেফটি স্কোৰ',
    'time': 'মতম',
    'behavior': 'চলন',
    'environment': 'পুং',
    
    // Map
    'touristMonitoring': 'ট\'ৰিষ্ট মনিটৰিং',
    'securityZones': 'সিকিউৰিটি জোন',
    'completeOverview': 'মপুং ফাৱা ইনাও',
    'mapControls': 'মেপ কন্ট্ৰোল',
    'filterDisplayOptions': 'ডিসপ্লে অপশন ফিল্টৰ তৌবিয়ু',
    'activeTourists': 'এক্টিভ ট\'ৰিষ্ট',
    'securityZoneStatus': 'সিকিউৰিটি জোনগী স্টেটাস',
    'lastSeen': 'অৰোৎপা উৎলে',
    
    // Login Page
    'digitalIndiaInitiative': 'ডিজিটেল ইন্ডিয়া পাহল',
    'govtOfIndia': 'ভাৰতকী গভৰমেন্ট | নৰ্থ-ইষ্ট ৰিজনেল ডেভেলপমেন্ট মিনিষ্ট্ৰি | ট\'ৰিজম ডিপাৰ্টমেন্ট',
    'poweredByAI': 'আৰ্টিফিচিয়েল ইন্টেলিজেন্সনা চালাইবা • ব্লকচেইন সিকিউৰিটি • IoT সেন্সৰ • এন্ড-টু-এন্ড এনক্ৰিপশন',
    'ministryFooter': 'ট\'ৰিজম মিনিষ্ট্ৰি | নৰ্থ-ইষ্ট ইন্ডিয়া গভৰমেন্ট | ডিজিটেল ইন্ডিয়া পাহল',
    'systemDescription': 'নৰ্থ-ইষ্ট ভাৰতদা ট\'ৰিজমগীদমক AI পাৱাৰ তৌৰিবা সিকিউৰিটি মনিটৰিং সিষ্টেম অমসুং মসিদা ব্লকচেইন বেজড ডিজিটেল আইডেন্টিটি, ৰিয়েল-টাইম এনোমেলি ডিটেকশন, মাল্টিলিঙ্গুৱেল ইমৰ্জেন্সি ৰেসপনস অমসুং ইন্টিগ্ৰেটেড গভৰমেন্ট সাৰ্ভিস য়াওৰি।',
    'touristPortalTitle': 'ট\'ৰিষ্ট পৰ্টেল',
    'touristPortalSubtitle': 'AI-পাৱাৰ এলাৰ্ট অমসুং ইমৰ্জেন্সি ৰেসপনসকা লোইননা কমপ্ৰিহেনসিভ সিকিউৰিটি মনিটৰিং',
    'controlCenterTitle': 'কন্ট্ৰোল সেন্টাৰ',
    'controlCenterSubtitle': 'ল\' এনফোৰ্সমেন্ট অমসুং ট\'ৰিজম এডমিনিষ্ট্ৰেশনগীদমক এডভান্স মনিটৰিং ডেশবোৰ্ড',
    'digitalIdentityTitle': 'ডিজিটেল আইডেন্টিটি অমসুং ব্লকচেইন সিকিউৰিটি',
    'digitalIdentityDesc': 'ইমিউটেবল ৰেকোৰ্ডকা লোইননা সিকিউৰ ভেৰিফিকেশন',
    'realtimeScoringTitle': 'ৰিয়েল-টাইম সিকিউৰিটি স্কোৰিং',
    'realtimeScoringDesc': 'AI-পাৱাৰ ৰিস্ক এসেসমেন্ট অমসুং ৰেকমেন্ডেশন',
    'emergencySystemTitle': 'ইমৰ্জেন্সি ৰেসপনস সিষ্টেম',
    'emergencySystemDesc': 'লোকেশন-বেজড এসিষ্টেন্সকা লোইননা ইনষ্টেন্ট এলাৰ্ট',
    'multilingualTitle': 'মাল্টিলিঙ্গুৱেল সাপোৰ্ট',
    'multilingualDesc': 'হিন্দি, ইংলিশ, আসামিজ, বেঙালি ইন্টাৰফেস',
    'enterTouristPortal': 'ট\'ৰিষ্ট পৰ্টেলদা চংবা',
    'policeControlDashboard': 'পুলিশ কন্ট্ৰোল ডেশবোৰ্ড',
    'tourismAdministration': 'ট\'ৰিজম এডমিনিষ্ট্ৰেশন',
    'aiAnomalyDetection': 'AI এনোমেলি ডিটেকশন',
    'mlThreatId': 'মেশিন লাৰ্নিং-পাৱাৰ থ্ৰেট আইডেন্টিফিকেশন',
    'liveHeatMaps': 'লাইভ হিট মেপ অমসুং জিঅ\'-ফেন্সিং',
    'realtimeTouristDist': 'ৰিয়েল-টাইম ট\'ৰিষ্ট ডিষ্ট্ৰিবিউশন অমসুং জোন মনিটৰিং',
    'automatedEFIR': 'অটোমেটেড ই-এফআইআৰ অমসুং ইনচিডেন্ট ৰিপোৰ্টিং',
    'digitalDoc': 'ডিজিটেল ডকুমেন্টেশন অমসুং ৰেসপনস কোঅৰ্ডিনেশন',
    'resourceOptimization': 'ৰিচোৰ্স অপটিমাইজেশন',
    'predictiveAnalytics': 'পেট্ৰোল ডিপ্লয়মেন্টকীদমক প্ৰিডিক্টিভ এনালিটিক্স',
    
    // Login
    'govtLogin': 'গভৰমেন্ট লগইন পৰ্টেল',
    'selectRole': 'নহাক্কী পাং খন্থোক্কদবনি',
    'admin': 'এডমিন',
    'operator': 'অপাৰেটৰ',
    'responder': 'ৰেসপনডৰ',
    'welcomeToSafety': 'ভাৰত ট\'ৰিষ্ট সেফটি সিস্টেমদা তাৰাক্লিবা'
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('english');

  const setLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
    // Store in localStorage for persistence
    localStorage.setItem('preferredLanguage', lang);
    console.log('Language changed to:', lang);
  };

  const t = (key: string): string => {
    const translation = translations[currentLanguage]?.[key] || translations.english?.[key] || key;
    if (!translations[currentLanguage]?.[key] && translations.english?.[key]) {
      console.log(`Missing translation for "${key}" in ${currentLanguage}, using English fallback`);
    }
    return translation;
  };

  // Load saved language preference on mount
  React.useEffect(() => {
    const savedLang = localStorage.getItem('preferredLanguage') as Language;
    if (savedLang && translations[savedLang]) {
      setCurrentLanguage(savedLang);
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
