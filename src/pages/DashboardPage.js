import React from 'react';
import KpiCard from '../components/KpiCard';
import ChartPlaceholder from '../components/ChartPlaceholder';
import TablePlaceholder from '../components/TablePlaceholder';

const DashboardPage = () => {
  const kpiData = [
    { title: 'تعداد اشتراک‌کنندگان', value: '125,432', icon: '👥', color: 'blue' },
    { title: 'کامیاب', value: '45,231', icon: '✅', color: 'green' },
    { title: 'ناکام', value: '80,201', icon: '❌', color: 'red' },
    { title: 'نرخ کامیابی', value: '36.1%', icon: '📈', color: 'purple' },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-light text-gray-900 mb-3">داشبورد تحلیل نتایج</h1>
          <p className="text-gray-600 text-lg">سیستم تحلیل نتایج کانکور</p>
        </div>

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {kpiData.map((kpi, index) => (
            <KpiCard 
              key={index} 
              title={kpi.title} 
              value={kpi.value} 
              icon={kpi.icon}
              color={kpi.color}
            />
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <ChartPlaceholder title="نمودار روند سالانه" icon="📅" />
          <ChartPlaceholder title="تحلیل ولایات" icon="🗺️" />
          <ChartPlaceholder title="تحلیل پوهنتون‌ها" icon="🎓" />
        </div>

        {/* Table Section */}
        <TablePlaceholder />
      </div>
    </div>
  );
};

export default DashboardPage;
