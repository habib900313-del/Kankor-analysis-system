import React, { useState } from 'react';

const UniversityComparisonChart = ({ data }) => {
  const [chartType, setChartType] = useState('students');

  const getBarHeight = (value, maxValue) => `${(value / maxValue) * 100}%`;

  const maxStudents = Math.max(...data.map(u => u.students));
  const maxFaculties = Math.max(...data.map(u => u.faculties));
  const maxDepartments = Math.max(...data.map(u => u.departments));

  const getChartData = () => {
    switch (chartType) {
      case 'students':
        return data.map(u => ({ ...u, value: u.students, maxValue: maxStudents }));
      case 'faculties':
        return data.map(u => ({ ...u, value: u.faculties, maxValue: maxFaculties }));
      case 'departments':
        return data.map(u => ({ ...u, value: u.departments, maxValue: maxDepartments }));
      default:
        return data.map(u => ({ ...u, value: u.students, maxValue: maxStudents }));
    }
  };

  const getChartLabel = () => {
    switch (chartType) {
      case 'students':
        return 'تعداد محصل';
      case 'faculties':
        return 'تعداد پوهنخی‌ها';
      case 'departments':
        return 'تعداد دیپارتمنت‌ها';
      default:
        return 'تعداد محصل';
    }
  };

  const chartData = getChartData();
  const sortedData = [...chartData].sort((a, b) => b.value - a.value).slice(0, 8);

  return (
    <div className="bg-gradient-to-br from-green-100 to-sky-100 rounded-2xl shadow-md border border-gray-100 p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base sm:text-lg font-bold text-gray-800">مقایسه پوهنتون‌ها</h3>
        <div className="flex bg-white/60 p-1 rounded-lg">
          <button
            onClick={() => setChartType('students')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${
              chartType === 'students' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            محصل
          </button>
          <button
            onClick={() => setChartType('faculties')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${
              chartType === 'faculties' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            پوهنخی
          </button>
          <button
            onClick={() => setChartType('departments')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${
              chartType === 'departments' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            دیپارتمنت
          </button>
        </div>
      </div>

      {/* Chart Container */}
      <div className="h-80 relative">
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-cols-4 grid-rows-5 pointer-events-none px-2 py-2">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="border-b border-gray-200/20"></div>
          ))}
          {[...Array(4)].map((_, i) => (
            <div key={i} className="border-l border-gray-200/20"></div>
          ))}
        </div>

        {/* Chart Bars */}
        <div className="h-full flex items-end justify-between px-2 pb-8">
          {sortedData.map((item, index) => (
            <div
              key={index}
              className="flex-1 mx-1 h-full flex flex-col justify-end relative group"
            >
              {/* Bar */}
              <div
                className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg relative group hover:from-blue-600 hover:to-blue-500 transition-all cursor-pointer"
                style={{ height: getBarHeight(item.value, item.maxValue) }}
              >
                {/* Tooltip */}
                <div className="absolute -top-8 right-1/2 translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  {item.value.toLocaleString('fa-IR')}
                </div>
              </div>
              
              {/* Label */}
              <div className="absolute -bottom-6 right-0 left-0 text-center">
                <span className="text-[10px] font-medium text-gray-700 truncate block">
                  {item.name.replace('پوهنتون ', '')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-12 border-t border-gray-200/30 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-600">{getChartLabel()}</span>
          <span className="text-xs text-gray-500">بیشترین 8 پوهنتون</span>
        </div>
      </div>
    </div>
  );
};

export default UniversityComparisonChart;
