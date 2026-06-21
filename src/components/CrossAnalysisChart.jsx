import React, { useState } from 'react';

const CrossAnalysisChart = () => {
  const [chartType, setChartType] = useState('scatter');

  const chartData = [
    { province: 'کابل', value: 82, type: 'public' },
    { province: 'هرات', value: 50, type: 'public' },
    { province: 'بلخ', value: 65, type: 'public' },
    { province: 'قندهار', value: 45, type: 'public' },
    { province: 'بامیان', value: 90, type: 'elite' },
    { province: 'نگرهر', value: 55, type: 'public' },
    { province: 'غزنی', value: 40, type: 'public' },
  ];

  const getBarHeight = (value) => `${(value / 100) * 100}%`;

  return (
    <section className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h4 className="font-headline font-bold text-lg text-primary">Cross-Analysis Portfolio</h4>
          <p className="text-secondary text-sm">Provincial Pass Rate vs. School Tiering Dynamics</p>
        </div>
        <div className="flex bg-surface-container-high p-1 rounded-lg">
          <button
            onClick={() => setChartType('scatter')}
            className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${
              chartType === 'scatter' 
                ? 'bg-white text-primary shadow-sm' 
                : 'text-secondary hover:text-primary'
            }`}
          >
            Scatter
          </button>
          <button
            onClick={() => setChartType('heatmap')}
            className={`px-4 py-1.5 text-xs font-bold transition-all ${
              chartType === 'heatmap' 
                ? 'bg-white text-primary shadow-sm' 
                : 'text-secondary hover:text-primary'
            }`}
          >
            Heatmap
          </button>
        </div>
      </div>

      {/* Chart Container */}
      <div className="h-[420px] w-full relative flex items-end justify-between px-4">
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 pointer-events-none px-8 py-4">
          {[...Array(24)].map((_, i) => (
            <div key={i} className="border-b border-outline-variant/10"></div>
          ))}
          {[...Array(6)].map((_, i) => (
            <div key={i} className="border-l border-outline-variant/10"></div>
          ))}
        </div>

        {/* Chart Bars */}
        {chartData.map((item, index) => (
          <div
            key={index}
            className="h-full w-12 bg-primary/20 rounded-t-lg relative group flex flex-col justify-end"
            style={{ height: getBarHeight(item.value) }}
          >
            {/* Tooltip */}
            <div className="absolute -top-10 right-1/2 translate-x-1/2 bg-primary text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
              {item.value}%
            </div>
            
            {/* Bar Fill */}
            <div 
              className={`h-full rounded-t-lg transition-all group-hover:opacity-80 ${
                item.type === 'elite' ? 'bg-tertiary' : 'bg-primary'
              }`}
            ></div>
            
            {/* Label */}
            <span className="absolute -bottom-8 right-1/2 translate-x-1/2 text-[10px] font-bold text-secondary uppercase tracking-tighter">
              {item.province}
            </span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-16 flex gap-8 items-center border-t border-outline-variant/10 pt-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary"></div>
          <span className="text-xs font-medium text-secondary">Public Institutions</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-tertiary"></div>
          <span className="text-xs font-medium text-secondary">Elite Merit Districts</span>
        </div>
      </div>
    </section>
  );
};

export default CrossAnalysisChart;
