
import React from 'react';
import { AiIcon } from './Icons';

const TypingIndicator: React.FC = () => (
  <div className="flex justify-start w-full">
    <div className="flex items-center gap-3">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-cyan-500 flex items-center justify-center">
        <AiIcon className="w-5 h-5 text-white" />
      </div>
      <div className="px-5 py-3 bg-gray-700 rounded-r-2xl rounded-tl-2xl flex items-center space-x-1.5">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-0"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></div>
      </div>
    </div>
  </div>
);

export default TypingIndicator;
