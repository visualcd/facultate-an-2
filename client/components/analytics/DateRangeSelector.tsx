'use client';

import { useState } from 'react';

interface DateRangeSelectorProps {
  onRangeChange: (startDate: string, endDate: string) => void;
}

export default function DateRangeSelector({ onRangeChange }: DateRangeSelectorProps) {
  const [selectedRange, setSelectedRange] = useState<string>('30');
  const [customStart, setCustomStart] = useState<string>('');
  const [customEnd, setCustomEnd] = useState<string>('');

  const handlePresetChange = (days: string) => {
    setSelectedRange(days);
    
    if (days === 'custom') {
      return;
    }

    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    onRangeChange(startDate.toISOString(), endDate.toISOString());
  };

  const handleCustomApply = () => {
    if (customStart && customEnd) {
      const start = new Date(customStart);
      const end = new Date(customEnd);
      
      if (start <= end) {
        onRangeChange(start.toISOString(), end.toISOString());
      }
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6">
      <h3 className="text-sm font-semibold mb-3">Perioadă de Timp</h3>
      
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => handlePresetChange('7')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedRange === '7'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Ultima săptămână
        </button>
        
        <button
          onClick={() => handlePresetChange('30')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedRange === '30'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Ultima lună
        </button>
        
        <button
          onClick={() => handlePresetChange('90')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedRange === '90'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Ultimele 3 luni
        </button>
        
        <button
          onClick={() => handlePresetChange('365')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedRange === '365'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Ultimul an
        </button>
        
        <button
          onClick={() => handlePresetChange('custom')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedRange === 'custom'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Personalizat
        </button>
      </div>

      {selectedRange === 'custom' && (
        <div className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[150px]">
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
              Data început
            </label>
            <input
              type="date"
              id="startDate"
              value={customStart}
              onChange={(e) => setCustomStart(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex-1 min-w-[150px]">
            <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
              Data sfârșit
            </label>
            <input
              type="date"
              id="endDate"
              value={customEnd}
              onChange={(e) => setCustomEnd(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <button
            onClick={handleCustomApply}
            disabled={!customStart || !customEnd}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Aplică
          </button>
        </div>
      )}
    </div>
  );
}
