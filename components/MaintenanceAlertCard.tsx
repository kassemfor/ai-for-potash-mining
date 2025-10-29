import React from 'react';
import { type MaintenanceAlert } from '../types';
import { AlertIcon } from './Icons';

const MaintenanceAlertCard: React.FC<{ alert: MaintenanceAlert }> = ({ alert }) => {
  const urgencyColors = {
    High: 'bg-red-500/20 border border-red-500 text-red-300',
    Medium: 'bg-yellow-500/20 border border-yellow-500 text-yellow-300',
    Low: 'bg-blue-500/20 border border-blue-500 text-blue-300',
  };

  const urgencyClass = urgencyColors[alert.urgency] || 'bg-gray-500/20 border-gray-500 text-gray-300';

  return (
    <div className="mt-4 border-t border-gray-500/50 pt-3 text-left">
      <div className="flex items-center gap-2 text-sm font-semibold text-white mb-2">
        <AlertIcon className="w-5 h-5 text-yellow-300" />
        <span>Predictive Maintenance Alert</span>
      </div>
      <div className="bg-gray-800/50 rounded-lg p-3 space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="font-semibold text-gray-400">Equipment ID:</span>
          <span className="font-mono text-white">{alert.equipmentId}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-400">Predicted Failure:</span>
          <span className="text-white">{alert.failureType}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-semibold text-gray-400">Urgency:</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${urgencyClass}`}>
            {alert.urgency}
          </span>
        </div>
        <div>
          <span className="font-semibold text-gray-400 block mb-1">Recommended Action:</span>
          <p className="text-white bg-gray-900/50 p-2 rounded">{alert.recommendedAction}</p>
        </div>
      </div>
    </div>
  );
};

export default MaintenanceAlertCard;
