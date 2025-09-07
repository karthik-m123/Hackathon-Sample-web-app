import { useState, useEffect, useRef } from 'react';
import { useLanguage, Language } from '../contexts/LanguageContext';

interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
}

const languageOptions: LanguageOption[] = [
  { code: 'hindi', name: 'Hindi', nativeName: 'हिन्दी', flag: 'IN' },
  { code: 'english', name: 'English', nativeName: 'English', flag: 'EN' },
  { code: 'bengali', name: 'Bengali', nativeName: 'বাংলা', flag: 'IN' },
  { code: 'tamil', name: 'Tamil', nativeName: 'தமிழ்', flag: 'IN' },
  { code: 'telugu', name: 'Telugu', nativeName: 'తెలుగు', flag: 'IN' },
  { code: 'gujarati', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: 'IN' },
  { code: 'marathi', name: 'Marathi', nativeName: 'मराठी', flag: 'IN' },
  { code: 'punjabi', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: 'IN' },
  { code: 'assamese', name: 'Assamese', nativeName: 'অসমীয়া', flag: 'IN' },
  { code: 'manipuri', name: 'Manipuri', nativeName: 'মৈতৈলোন্', flag: 'IN' }
];

interface LanguageSwitcherProps {
  variant?: 'header' | 'sidebar' | 'dropdown';
}

function LanguageSwitcher({ variant = 'dropdown' }: LanguageSwitcherProps) {
  const { currentLanguage, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentOption = languageOptions.find(lang => lang.code === currentLanguage);

  const handleLanguageChange = (languageCode: Language) => {
    setLanguage(languageCode);
    setIsOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  if (variant === 'header') {
    return (
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white hover:bg-white/20 transition-all duration-200 border border-white/20"
        >
          <span className="text-sm font-medium">{currentOption?.nativeName}</span>
          <span className="text-xs">{isOpen ? '▲' : '▼'}</span>
        </button>

        {isOpen && (
          <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-xl z-[9999] max-h-80 overflow-y-auto">
            <div className="p-2">
              {languageOptions.map((option) => (
                <button
                  key={option.code}
                  onClick={() => handleLanguageChange(option.code)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 hover:bg-gray-50 ${
                    currentLanguage === option.code ? 'bg-blue-50 border border-blue-200' : ''
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="text-left">
                      <div className="font-medium text-gray-900">{option.nativeName}</div>
                      <div className="text-sm text-gray-500">{option.name}</div>
                    </div>
                  </div>
                  {currentLanguage === option.code && (
                    <span className="text-blue-600 text-xs font-bold">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-sm font-semibold text-gray-700">Language</span>
        </div>
        <div className="space-y-2">
          {languageOptions.slice(0, 3).map((option) => (
            <button
              key={option.code}
              onClick={() => handleLanguageChange(option.code)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                currentLanguage === option.code
                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                  : 'hover:bg-gray-50 text-gray-600'
              }`}
            >
              <span className="text-sm font-medium">{option.nativeName}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Default dropdown variant
  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        {currentOption?.nativeName}
        <span className="ml-2 text-xs">{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 z-[9999] mt-2 w-56 origin-top-right bg-white border border-gray-300 rounded-md shadow-lg">
          <div className="py-1">
            {languageOptions.map((option) => (
              <button
                key={option.code}
                onClick={() => handleLanguageChange(option.code)}
                className={`flex items-center w-full px-4 py-2 text-sm hover:bg-gray-100 ${
                  currentLanguage === option.code ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                }`}
              >
                <div className="text-left">
                  <div className="font-medium">{option.nativeName}</div>
                  <div className="text-xs text-gray-500">{option.name}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export { LanguageSwitcher };
