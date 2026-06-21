import React from 'react';

const KpiCard = ({ title, value, icon, color = 'blue' }) => {
  const colorClasses = {
    blue: {
      bg: 'bg-blue-50',
      iconBg: 'bg-blue-500',
      iconText: 'text-white',
      text: 'text-blue-600',
      border: 'border-blue-100'
    },
    green: {
      bg: 'bg-green-50',
      iconBg: 'bg-green-500',
      iconText: 'text-white',
      text: 'text-green-600',
      border: 'border-green-100'
    },
    red: {
      bg: 'bg-red-50',
      iconBg: 'bg-red-500',
      iconText: 'text-white',
      text: 'text-red-600',
      border: 'border-red-100'
    },
    purple: {
      bg: 'bg-purple-50',
      iconBg: 'bg-purple-500',
      iconText: 'text-white',
      text: 'text-purple-600',
      border: 'border-purple-100'
    },
  };

  const currentColor = colorClasses[color];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 p-8 group">
      <div className="flex items-center justify-between mb-6">
        <div className={`w-16 h-16 ${currentColor.bg} rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-200`}>
          <span className={`text-2xl ${currentColor.text}`}>{icon}</span>
        </div>
        <div className={`w-2 h-2 ${currentColor.bg} rounded-full`}></div>
      </div>
      
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">{title}</h3>
        <p className="text-4xl font-light text-gray-900">{value}</p>
      </div>
    </div>
  );
};

export default KpiCard;
