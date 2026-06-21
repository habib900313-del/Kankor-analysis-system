import React from 'react';
import { HiOutlineChartBar } from 'react-icons/hi2';
import EnhancedKpiCard from '../components/EnhancedKpiCard';
import CrossAnalysisChart from '../components/CrossAnalysisChart';
import ExecutiveInsights from '../components/ExecutiveInsights';
import TopSchoolsTable from '../components/TopSchoolsTable';
import NationalTrendChart from '../components/NationalTrendChart';

const EnhancedDashboardPage = () => {
  const kpiData = [
    {
      title: 'Total Applicants',
      value: '142.8k',
      icon: '👥',
      trend: 'up',
      trendValue: '+12.4% vs LY'
    },
    {
      title: 'General Pass Rate',
      value: '78.2%',
      icon: '✅',
      trend: 'neutral',
      trendValue: 'Optimal Range'
    },
    {
      title: 'Average Score',
      value: '284.5',
      icon: '📊',
      trend: 'down',
      trendValue: '-1.2 pts dev'
    },
    {
      title: 'Growth Velocity',
      value: '+4.2%',
      icon: '⚡',
      trend: 'up',
      trendValue: 'High Momentum',
      variant: 'special',
      bgColor: 'primary-container'
    }
  ];

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen">
      <div className="px-10 py-8">
        {/* KPI Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {kpiData.map((kpi, index) => (
            <EnhancedKpiCard
              key={index}
              title={kpi.title}
              value={kpi.value}
              icon={kpi.icon}
              trend={kpi.trend}
              trendValue={kpi.trendValue}
              variant={kpi.variant}
              bgColor={kpi.bgColor}
            />
          ))}
        </div>

        {/* Bento Grid Main Content */}
        <div className="grid grid-cols-12 gap-6 items-start">
          {/* Cross-Analysis Chart Container */}
          <CrossAnalysisChart />

          {/* Executive Insights Sidebar */}
          <ExecutiveInsights />

          {/* National Trend */}
          <NationalTrendChart />

          {/* Top Performing Schools */}
          <TopSchoolsTable />
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-10 left-10 z-50">
        <button className="flex items-center justify-center w-16 h-16 bg-tertiary rounded-full shadow-2xl text-white hover:scale-105 transition-transform">
          <HiOutlineChartBar className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
};

export default EnhancedDashboardPage;
