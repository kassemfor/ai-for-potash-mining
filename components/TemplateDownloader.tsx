
import React from 'react';
import { DownloadIcon } from './Icons';
import { ChatCategory } from '../types';

interface TemplateDownloaderProps {
  category: ChatCategory;
}

// Defines the paths to the static template files.
// These files must exist in the project's public asset directory.
const TEMPLATES: Record<string, {name: string, path: string}> = {
    dashboard: { name: 'production_data_template.csv', path: './templates/production_data.csv' },
    sustainability: { name: 'sustainability_metrics_template.csv', path: './templates/sustainability_metrics.csv'}
}

const TemplateDownloader: React.FC<TemplateDownloaderProps> = ({ category }) => {
    const template = TEMPLATES[category];
    if (!template) return null;

  return (
    <div className="bg-gray-800/50 rounded-lg p-3 mb-4 text-center backdrop-blur-sm animate-fade-in text-xs">
        <div className="flex items-center justify-center gap-4">
            <p className="text-gray-300">
                Need the correct data format? Download the template.
            </p>
            <a
                href={template.path}
                download={template.name}
                className="flex items-center gap-2 bg-gray-700/80 text-cyan-300 px-3 py-1.5 font-medium rounded-md hover:bg-gray-700 hover:text-white transition-all duration-300 text-xs"
            >
                <DownloadIcon className="w-4 h-4" />
                <span>Download Template</span>
            </a>
        </div>
    </div>
  );
};

export default TemplateDownloader;
