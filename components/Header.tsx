import React from 'react';
import SakhaaLogoIcon from './icons/SakhaaLogoIcon';
import ShareIcon from './icons/ShareIcon';

interface HeaderProps {
  onShare: () => void;
}

const Header: React.FC<HeaderProps> = ({ onShare }) => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <SakhaaLogoIcon className="w-8 h-8 text-rose-500" />
          <h1 className="text-2xl font-bold text-rose-900 tracking-tight">
            Sakhaa AI
          </h1>
        </div>
        <button
          onClick={onShare}
          className="p-2 rounded-full text-gray-600 hover:bg-gray-100 hover:text-rose-600 transition-colors focus:outline-none focus:ring-2 focus:ring-rose-500"
          aria-label="Share this app"
        >
          <ShareIcon className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};

export default Header;