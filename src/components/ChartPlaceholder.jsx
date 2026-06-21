import React from 'react';

const ChartPlaceholder = ({ title, icon = '📊' }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 p-8">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-lg font-medium text-gray-900">{title}</h3>
        <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center">
          <span className="text-blue-600">{icon}</span>
        </div>
      </div>
      <div className="flex items-center justify-center h-80 bg-gray-50 rounded-2xl border border-gray-100">
        <div className="text-center">
          <div className="w-24 h-24 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
            <span className="text-4xl text-blue-600">{icon}</span>
          </div>
          <p className="text-gray-500 text-sm mb-4">نمودار در اینجا نمایش داده خواهد شد</p>
          <div className="flex justify-center space-x-reverse space-x-1">
            <div className="w-8 h-1 bg-blue-200 rounded-full"></div>
            <div className="w-8 h-1 bg-blue-300 rounded-full"></div>
            <div className="w-8 h-1 bg-blue-400 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartPlaceholder;
