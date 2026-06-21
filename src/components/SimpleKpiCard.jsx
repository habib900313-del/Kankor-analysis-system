import React from 'react';

const SimpleKpiCard = ({ title, value, icon, color = 'blue' }) => {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200',
    green: 'bg-green-50 border-green-200',
    red: 'bg-red-50 border-red-200',
    purple: 'bg-purple-50 border-purple-200',
  };

  return (
    <div className="font-[Vazirmatn] relative bg-gradient-to-br from-green-100 to-sky-100 rounded-2xl shadow-md p-4 sm:p-5 lg:p-6 w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex flex-col min-w-0">
          <h3 className="text-xs sm:text-sm font-medium text-gray-600 mb-1 sm:mb-2">{title}</h3>
          <p className="text-2xl sm:text-3xl font-bold text-gray-800">{value}</p>
        </div>
        <div className={`w-10 h-10 sm:w-12 sm:h-12 ${colorClasses[color]} rounded-lg flex items-center justify-center shrink-0 ml-3`}>
          <span className="text-lg sm:text-xl">{icon}</span>
        </div>
      </div>
    </div>
  );
};

export default SimpleKpiCard;
