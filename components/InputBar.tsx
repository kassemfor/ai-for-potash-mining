// Create the InputBar.tsx component.
import React, { useState, useRef, useMemo } from 'react';
import { type UploadedFile, type ChatCategory } from '../types';
import { PaperAirplaneIcon, PaperClipIcon, XIcon } from './Icons';
import UploadedFilePreview from './UploadedFilePreview';
// FIX: Import CATEGORIES to use in file validation error messages.
import { CATEGORIES } from '../constants';

interface InputBarProps {
  onSendMessage: (prompt: string, file?: UploadedFile) => void;
  placeholder: string;
  isLoading: boolean;
  selectedCategory: ChatCategory;
  fileError: string | null;
  onSetFileError: (error: string | null) => void;
}

const InputBar: React.FC<InputBarProps> = ({ 
    onSendMessage, 
    placeholder, 
    isLoading,
    selectedCategory,
    fileError,
    onSetFileError
}) => {
  const [prompt, setPrompt] = useState('');
  const [file, setFile] = useState<UploadedFile | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fileInputConfig = useMemo(() => {
    switch (selectedCategory) {
        case 'dashboard':
        case 'sustainability':
            return { accept: '.csv', type: 'text/csv' };
        case 'geology':
            return { accept: 'image/*', type: 'image' };
        default:
            return { accept: 'image/*,application/pdf', type: 'any' };
    }
  }, [selectedCategory]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    onSetFileError(null); // Clear previous errors

    if (selectedFile) {
        // Validate file type
        const isDataCategory = selectedCategory === 'dashboard' || selectedCategory === 'sustainability';
        if (isDataCategory && selectedFile.type !== 'text/csv') {
            onSetFileError(`Invalid file type. Please upload a .csv file for the ${CATEGORIES[selectedCategory].title} module.`);
            return;
        }

        const isGeologyCategory = selectedCategory === 'geology';
        if(isGeologyCategory && !selectedFile.type.startsWith('image/')) {
            onSetFileError('Invalid file type. Please upload an image file for the Geology module.');
            return;
        }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setFile({
          name: selectedFile.name,
          type: selectedFile.type,
          size: selectedFile.size,
          content: isDataCategory ? result : result.split(',')[1],
        });
      };
      
      if (isDataCategory) {
        reader.readAsText(selectedFile);
      } else {
        reader.readAsDataURL(selectedFile);
      }
    }
    // Reset file input to allow re-uploading the same file
    if (event.target) {
        event.target.value = '';
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    onSetFileError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || fileError || (!prompt.trim() && !file)) return;
    onSendMessage(prompt, file || undefined);
    setPrompt('');
    setFile(null);
  };

  const handleAttachClick = () => {
    fileInputRef.current?.click();
  }

  const showAttachButton = ['geology', 'dashboard', 'sustainability'].includes(selectedCategory);

  return (
    <div className="flex-shrink-0 bg-gray-900/50 backdrop-blur-md border-t border-gray-700/50 px-4 py-3 sm:px-6">
        {fileError && (
             <div className="bg-red-500/20 border border-red-500 text-red-300 rounded-lg p-2 flex items-center justify-between text-xs mb-2 animate-fade-in">
                <span>{fileError}</span>
                <button onClick={() => onSetFileError(null)} className="p-1 rounded-full text-red-300 hover:bg-red-500/30 hover:text-white transition-colors">
                    <XIcon className="w-4 h-4" />
                </button>
            </div>
        )}
      {file && !fileError && <UploadedFilePreview file={file} onRemove={handleRemoveFile} />}
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex items-center">
          <input
            ref={fileInputRef}
            type="file"
            accept={fileInputConfig.accept}
            onChange={handleFileChange}
            className="hidden"
          />
          {showAttachButton && (
            <button
                type="button"
                onClick={handleAttachClick}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                aria-label="Attach file"
            >
                <PaperClipIcon className="w-5 h-5" />
            </button>
          )}
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                handleSubmit(e);
              }
            }}
            placeholder={placeholder}
            rows={1}
            className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none resize-none px-2"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="p-2 text-white bg-cyan-600 rounded-full disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
            // FIX: Convert fileError (string | null) to a boolean to satisfy the 'disabled' prop type.
            disabled={isLoading || !!fileError || (!prompt.trim() && !file)}
            aria-label="Send message"
          >
            <PaperAirplaneIcon className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputBar;