import React from 'react';

const NationalTrendChart = () => {
  const trendData = [
    { year: 1393, value: 30, isActive: false },
    { year: 1394, value: 42, isActive: false },
    { year: 1395, value: 55, isActive: false },
    { year: 1396, value: 48, isActive: false },
    { year: 1397, value: 65, isActive: false },
    { year: 1398, value: 72, isActive: false },
    { year: 1399, value: 88, isActive: false },
    { year: 1400, value: 82, isActive: false },
    { year: 1401, value: 95, isActive: false },
    { year: 1402, value: 100, isActive: true },
  ];

  const getBarColor = (value, isActive) => {
    if (isActive) return 'bg-primary hover:bg-primary-container';
    if (value >= 80) return 'bg-indigo-800 hover:bg-indigo-900';
    if (value >= 70) return 'bg-indigo-600 hover:bg-indigo-700';
    if (value >= 60) return 'bg-indigo-400 hover:bg-indigo-500';
    if (value >= 50) return 'bg-indigo-300 hover:bg-indigo-400';
    if (value >= 40) return 'bg-indigo-200 hover:bg-indigo-300';
    return 'bg-slate-100 hover:bg-slate-200';
  };

  const getBarHeight = (value) => `${(value / 100) * 100}%`;

  return (
    <section className="col-span-12 lg:col-span-6 bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/10 relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h4 className="font-headline font-bold text-lg text-primary">National Participation Trend</h4>
          <p className="text-secondary text-sm">10-Year Decadal Lifecycle Analysis</p>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 flex items-end gap-1">
        {trendData.map((item, index) => (
          <div
            key={index}
            className="flex-1 flex flex-col justify-end group cursor-pointer h-full"
          >
            <div
              className={`w-full rounded-sm transition-all duration-300 relative ${getBarColor(item.value, item.isActive)}`}
              style={{ height: getBarHeight(item.value) }}
            >
              {/* Peak Indicator */}
              {item.isActive && (
                <div className="absolute -top-6 right-1/2 translate-x-1/2 text-[10px] font-black text-primary">
                  PEAK
                </div>
              )}
            </div>
            <span className={`mt-2 text-[9px] text-center font-bold ${
              item.isActive ? 'text-primary' : 'text-slate-400'
            }`}>
              {item.year}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NationalTrendChart;
