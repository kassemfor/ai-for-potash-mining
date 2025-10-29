import React from 'react';
import { type UploadedFile } from '../types';
import { XIcon } from './Icons';

interface UploadedFilePreviewProps {
  file: UploadedFile;
  onRemove: () => void;
}

function formatBytes(bytes: number, decimals = 2) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}


const UploadedFilePreview: React.FC<UploadedFilePreviewProps> = ({ file, onRemove }) => {
  return (
    <div className="bg-gray-700/50 border border-gray-600/70 rounded-lg p-2 flex items-center justify-between text-xs mb-2 animate-fade-in">
        <div className="flex flex-col overflow-hidden">
            <span className="font-semibold text-white truncate">{file.name}</span>
            <span className="text-gray-400">{formatBytes(file.size)} - {file.type}</span>
        </div>
        <button onClick={onRemove} className="p-1 rounded-full text-gray-400 hover:bg-gray-600 hover:text-white transition-colors">
            <XIcon className="w-4 h-4" />
        </button>
    </div>
  );
};

export default UploadedFilePreview;
