// Create the Message.tsx component.
import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { type ChatMessage, type ChatCategory } from '../types';
import { AiIcon, UserIcon, CopyIcon } from './Icons';
import MaintenanceAlertCard from './MaintenanceAlertCard';
import UploadedFilePreview from './UploadedFilePreview';

interface MessageProps {
  message: ChatMessage;
  selectedCategory: ChatCategory;
}

const Message: React.FC<MessageProps> = ({ message, selectedCategory }) => {
  const isAi = message.sender === 'ai';
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const showExportButton = isAi && (selectedCategory === 'dashboard' || selectedCategory === 'sustainability') && message.text.includes('|');

  return (
    <div className={`flex w-full ${isAi ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex gap-3 max-w-2xl ${isAi ? '' : 'flex-row-reverse'}`}>
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            isAi ? 'bg-gradient-to-br from-green-400 to-cyan-500' : 'bg-gray-600'
          }`}
        >
          {isAi ? (
            <AiIcon className="w-5 h-5 text-white" />
          ) : (
            <UserIcon className="w-5 h-5 text-white" />
          )}
        </div>
        <div
          className={`relative px-5 py-3 rounded-2xl group ${
            isAi
              ? 'bg-gray-700 rounded-bl-none'
              : 'bg-blue-600 text-white rounded-br-none'
          }`}
        >
          {showExportButton && (
            <button
              onClick={handleCopy}
              className="absolute top-2 right-2 p-1.5 bg-gray-800/50 rounded-full text-gray-300 hover:bg-gray-800 hover:text-white transition-opacity opacity-0 group-hover:opacity-100"
              title="Copy table to clipboard"
            >
              <CopyIcon className="w-4 h-4" />
            </button>
          )}

          {message.file && !isAi && (
            <div className="mb-2">
                <p className="text-sm">{message.text}</p>
                <div className="mt-2 bg-blue-500/80 border border-blue-400 rounded-lg p-2 text-xs">
                    <span className="font-semibold">{message.file.name}</span>
                    <span className="text-blue-200"> attached</span>
                </div>
            </div>
           )}
          
          {(isAi || !message.file) && <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.text}</ReactMarkdown>}

          {message.maintenanceAlert && (
            <MaintenanceAlertCard alert={message.maintenanceAlert} />
          )}
          
          {isCopied && <div className="absolute bottom-2 right-2 text-xs bg-green-500/80 text-white px-2 py-0.5 rounded-full">Copied!</div>}

          {message.sources && message.sources.length > 0 && (
            <div className="mt-4 border-t border-gray-500/50 pt-3">
              <h4 className="text-xs font-semibold text-gray-300 mb-2">Sources:</h4>
              <div className="flex flex-col space-y-2 text-xs">
                {message.sources.map((source, index) => (
                  <a
                    key={index}
                    href={source.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 truncate transition-colors"
                  >
                    {index + 1}. {source.title || source.uri}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Message;