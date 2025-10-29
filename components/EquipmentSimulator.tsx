
import React, { useState } from 'react';

interface EquipmentSimulatorProps {
  onSimulate: (prompt: string) => void;
}

type EquipmentType = 'Conveyor Belt' | 'Grinding Mill' | 'Crusher';

const EquipmentSimulator: React.FC<EquipmentSimulatorProps> = ({ onSimulate }) => {
  const [equipmentType, setEquipmentType] = useState<EquipmentType>('Conveyor Belt');
  const [vibration, setVibration] = useState(0.78);
  const [temperature, setTemperature] = useState(85.1);

  const handleSubmit = () => {
    const prompt = `
Analyze the following simulated data for a ${equipmentType}:
- Vibration Level: ${vibration.toFixed(2)} g (Threshold: 0.6 g)
- Motor Temperature: ${temperature.toFixed(1)}°C (Threshold: 80.0°C)

Based on this data, determine if a predictive maintenance alert is required.
    `.trim();
    onSimulate(prompt);
  };

  const getSliderTrackStyle = (value: number, max: number) => {
    const percentage = (value / max) * 100;
    const color = value > max * 0.75 ? '#f87171' : (value > max * 0.5 ? '#facc15' : '#4ade80');
    return {
      background: `linear-gradient(to right, ${color} ${percentage}%, #4b5563 ${percentage}%)`
    };
  }

  return (
    <div className="bg-gray-800/50 rounded-lg p-4 mb-4 text-left backdrop-blur-sm animate-fade-in">
      <h3 className="text-sm font-semibold text-gray-300 mb-4 text-center">Interactive Equipment Simulator</h3>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="equipmentType" className="block text-xs font-medium text-gray-400 mb-1">Equipment Type</label>
          <select
            id="equipmentType"
            value={equipmentType}
            onChange={(e) => setEquipmentType(e.target.value as EquipmentType)}
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm text-white focus:ring-cyan-500 focus:border-cyan-500"
          >
            <option>Conveyor Belt</option>
            <option>Grinding Mill</option>
            <option>Crusher</option>
          </select>
        </div>

        <div>
            <div className="flex justify-between items-baseline">
                <label htmlFor="vibration" className="block text-xs font-medium text-gray-400">Vibration (g)</label>
                <span className="text-sm font-mono text-white bg-gray-900/50 px-2 py-0.5 rounded">{vibration.toFixed(2)}</span>
            </div>
            <input
                id="vibration"
                type="range"
                min="0"
                max="1.5"
                step="0.01"
                value={vibration}
                onChange={(e) => setVibration(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
                style={getSliderTrackStyle(vibration, 1.5)}
            />
        </div>

        <div>
            <div className="flex justify-between items-baseline">
                <label htmlFor="temperature" className="block text-xs font-medium text-gray-400">Temperature (°C)</label>
                <span className="text-sm font-mono text-white bg-gray-900/50 px-2 py-0.5 rounded">{temperature.toFixed(1)}</span>
            </div>
            <input
                id="temperature"
                type="range"
                min="20"
                max="120"
                step="0.1"
                value={temperature}
                onChange={(e) => setTemperature(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer"
                style={getSliderTrackStyle(temperature, 120)}
            />
        </div>
      </div>

      <button
        onClick={handleSubmit}
        className="w-full mt-6 bg-cyan-600/80 text-white px-4 py-2 text-sm font-semibold rounded-lg hover:bg-cyan-600 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg"
      >
        Simulate & Analyze
      </button>

      {/* Fix: Removed non-standard 'jsx' prop from <style> tag to resolve type error. Standard <style> is used for unscoped component styles. */}
      <style>{`
        .slider {
          -webkit-appearance: none;
          appearance: none;
        }
        .slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          background: #ffffff;
          border-radius: 50%;
          cursor: pointer;
          border: 2px solid #67e8f9;
        }
        .slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          background: #ffffff;
          border-radius: 50%;
          cursor: pointer;
          border: 2px solid #67e8f9;
        }
      `}</style>
    </div>
  );
};

export default EquipmentSimulator;
