// This script adds missing translation keys to all languages
// Run this to update the LanguageContext.tsx file

const missingTranslations = {
  hindi: {
    'kazirangaNationalPark': 'काजीरंगा राष्ट्रीय उद्यान प्रवेश द्वार',
    'coordinates': '26.6593° उत्तर, 93.1716° पूर्व',
    'touristAreaSafe': 'पर्यटक क्षेत्र - सुरक्षित'
  },
  tamil: {
    'kazirangaNationalPark': 'காசிராங்கா தேசிய பூங்கா நுழைவாயில்',
    'coordinates': '26.6593° வடக்கு, 93.1716° கிழக்கு',
    'touristAreaSafe': 'சுற்றுலாப் பகுதி - பாதுகாப்பானது'
  },
  telugu: {
    'kazirangaNationalPark': 'కాజీరంగా జాతీయ పార్క్ ప్రవేశ ద్వారం',
    'coordinates': '26.6593° ఉత్తర, 93.1716° తూర్పు',
    'touristAreaSafe': 'పర్యాటక ప్రాంతం - సురక్షితం'
  },
  punjabi: {
    'kazirangaNationalPark': 'ਕਾਜ਼ੀਰੰਗਾ ਨੈਸ਼ਨਲ ਪਾਰਕ ਪ੍ਰਵੇਸ਼ ਗੇਟ',
    'coordinates': '26.6593° ਉੱਤਰ, 93.1716° ਪੂਰਬ',
    'touristAreaSafe': 'ਸੈਲਾਨੀ ਖੇਤਰ - ਸੁਰੱਖਿਅਤ'
  },
  assamese: {
    'kazirangaNationalPark': 'কাজিৰঙা ৰাষ্ট্ৰীয় উদ্যান প্ৰৱেশ দ্বাৰ',
    'coordinates': '26.6593° উত্তৰ, 93.1716° পূৱ',
    'touristAreaSafe': 'পৰ্যটক অঞ্চল - সুৰক্ষিত'
  },
  manipuri: {
    'kazirangaNationalPark': 'কাজিরাঙ্গা নেশনেল পার্ক এন্ট্রেন্স গেট',
    'coordinates': '26.6593° উত্তর, 93.1716° পূর্ব',
    'touristAreaSafe': 'ট্যুরিস্ট এরিয়া - সেফ'
  }
};

console.log('Missing translations to add:', missingTranslations);
