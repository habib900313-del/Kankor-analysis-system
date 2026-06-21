import React, { useState } from 'react';

const YearComparisonChart = ({ data }) => {
  const [metric, setMetric] = useState('applicants');
  
  const getMetricData = () => {
    switch (metric) {
      case 'applicants':
        return data.map(d => ({ ...d, value: d.applicants, color: 'from-blue-500 to-blue-400' }));
      case 'passed':
        return data.map(d => ({ ...d, value: d.passed, color: 'from-emerald-500 to-emerald-400' }));
      case 'failed':
        return data.map(d => ({ ...d, value: d.failed, color: 'from-red-500 to-red-400' }));
      case 'passRate':
        return data.map(d => ({ 
          ...d, 
          value: (d.passed / d.applicants) * 100, 
          color: 'from-purple-500 to-purple-400' 
        }));
      default:
        return data.map(d => ({ ...d, value: d.applicants, color: 'from-blue-500 to-blue-400' }));
    }
  };

  const chartData = getMetricData();
  const maxValue = Math.max(...chartData.map(d => d.value));

  const getBarHeight = (value) => `${(value / maxValue) * 100}%`;

  const getMetricLabel = () => {
    switch (metric) {
      case 'applicants':
        return 'اشتراک‌کنندگان';
      case 'passed':
        return 'کامیابان';
      case 'failed':
        return 'ناکامان';
      case 'passRate':
        return 'نرخ کامیابی (%)';
      default:
        return 'اشتراک‌کنندگان';
    }
  };

  const formatValue = (value) => {
    if (metric === 'passRate') {
      return `${value.toFixed(1)}%`;
    }
    return value.toLocaleString('fa-IR');
  };

  return (
    <div className="font-[Vazirmatn] bg-gradient-to-br from-green-100 to-sky-100 rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base sm:text-lg font-bold text-gray-800">مقایسه سال‌ها</h3>
        <div className="flex bg-white/60 p-1 rounded-lg">
          <button
            onClick={() => setMetric('applicants')}
            className={`px-2 py-1 text-xs font-bold rounded-md transition-all ${
              metric === 'applicants' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            اشتراک
          </button>
          <button
            onClick={() => setMetric('passed')}
            className={`px-2 py-1 text-xs font-bold rounded-md transition-all ${
              metric === 'passed' 
                ? 'bg-white text-emerald-600 shadow-sm' 
                : 'text-gray-600 hover:text-emerald-600'
            }`}
          >
            کامیاب
          </button>
          <button
            onClick={() => setMetric('failed')}
            className={`px-2 py-1 text-xs font-bold rounded-md transition-all ${
              metric === 'failed' 
                ? 'bg-white text-red-600 shadow-sm' 
                : 'text-gray-600 hover:text-red-600'
            }`}
          >
            ناکام
          </button>
          <button
            onClick={() => setMetric('passRate')}
            className={`px-2 py-1 text-xs font-bold rounded-md transition-all ${
              metric === 'passRate' 
                ? 'bg-white text-purple-600 shadow-sm' 
                : 'text-gray-600 hover:text-purple-600'
            }`}
          >
            نرخ
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 relative">
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-rows-5 pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="border-b border-gray-200/20"></div>
          ))}
        </div>

        {/* Bars */}
        <div className="h-full flex items-end justify-between gap-2 px-2 pb-8">
          {chartData.map((item, index) => (
            <div
              key={index}
              className="flex-1 h-full flex flex-col justify-end relative group"
            >
              {/* Bar */}
              <div
                className={`w-full bg-gradient-to-t ${item.color} rounded-t-lg relative hover:opacity-90 transition-all cursor-pointer`}
                style={{ height: getBarHeight(item.value) }}
              >
                {/* Tooltip */}
                <div className="absolute -top-8 right-1/2 translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  {formatValue(item.value)}
                </div>
              </div>
              
              {/* Label */}
              <div className="absolute -bottom-6 right-0 left-0 text-center">
                <span className="text-[10px] font-medium text-gray-700">
                  {item.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-10 pt-2 border-t border-gray-200/30">
        <div className="text-center">
          <span className="text-xs font-medium text-gray-600">{getMetricLabel()}</span>
        </div>
      </div>
    </div>
  );
};

export default YearComparisonChart;
