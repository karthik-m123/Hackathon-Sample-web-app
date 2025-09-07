import React, { useState } from 'react';

interface LanguageSwitcherProps {
  variant?: 'header' | 'sidebar' | 'dropdown';
}

export function LanguageSwitcher({ variant = 'dropdown' }: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (variant === 'header') {
    return (
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white hover:bg-white/20 transition-all duration-200 border border-white/20"
        >
          <span className="text-sm font-medium">English</span>
          <span className="text-xs">{isOpen ? '▲' : '▼'}</span>
        </button>

        {isOpen && (
          <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-xl z-50">
            <div className="p-2">
              <button className="w-full flex items-center px-4 py-3 rounded-lg text-gray-900 hover:bg-gray-50">
                English
              </button>
              <button className="w-full flex items-center px-4 py-3 rounded-lg text-gray-900 hover:bg-gray-50">
                हिन्दी
              </button>
              <button className="w-full flex items-center px-4 py-3 rounded-lg text-gray-900 hover:bg-gray-50">
                বাংলা
              </button>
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
          <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left bg-blue-50 text-blue-700 border border-blue-200">
            <span className="text-sm font-medium">English</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left hover:bg-gray-50 text-gray-600">
            <span className="text-sm font-medium">हिन्दी</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left hover:bg-gray-50 text-gray-600">
            <span className="text-sm font-medium">বাংলা</span>
          </button>
        </div>
      </div>
    );
  }

  // Default dropdown variant
  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        English
        <span className="ml-2 text-xs">{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right bg-white border border-gray-300 rounded-md shadow-lg">
          <div className="py-1">
            <button className="flex items-center w-full px-4 py-2 text-sm bg-blue-50 text-blue-700">
              English
            </button>
            <button className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-100 text-gray-700">
              हिन्दी
            </button>
            <button className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-100 text-gray-700">
              বাংলা
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default LanguageSwitcher;
