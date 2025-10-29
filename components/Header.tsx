
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="relative z-10 flex-shrink-0 bg-gray-900/50 backdrop-blur-md border-b border-gray-700/50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <h1 className="text-xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-cyan-300 to-blue-400">
          AI for Potash Mining
        </h1>
        <p className="text-center text-xs text-gray-400">Industry Insights POC</p>
      </div>
    </header>
  );
};

export default Header;
