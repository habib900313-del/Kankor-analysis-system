import React, { useState } from 'react';
import SimpleKpiCard from '../components/SimpleKpiCard';
import TimeTrendChart from '../components/TimeTrendChart';
import YearComparisonChart from '../components/YearComparisonChart';
import TimeLineGraph from '../components/TimeLineGraph';

const YEARS = ['1403', '1402', '1401', '1400', '1399'];

const SAMPLE_DATA = [
  { year: '1403', applicants: 125432, passed: 45231, failed: 80201 },
  { year: '1402', applicants: 118765, passed: 41234, failed: 77531 },
  { year: '1401', applicants: 112340, passed: 38987, failed: 73353 },
  { year: '1400', applicants: 105678, passed: 35678, failed: 70000 },
  { year: '1399', applicants: 98765, passed: 32109, failed: 66656 },
];

const TimeAnalysisPage = () => {
  const [selectedYear, setSelectedYear] = useState('1403');

  const yearData = SAMPLE_DATA.find(d => d.year === selectedYear) || SAMPLE_DATA[0];
  const passRate = ((yearData.passed / yearData.applicants) * 100).toFixed(1);

  return (
    <div className="font-[Vazirmatn] bg-gradient-to-br from-gray-50 to-white min-h-screen" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Header */}
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900 mb-3">تحلیل زمانی</h1>
          <p className="text-gray-600 text-base sm:text-lg">تحلیل نتایج کانکور بر اساس سال‌های مختلف</p>
        </div>

        {/* Year Selector */}
        <div className="bg-gradient-to-br from-green-100 to-sky-100 rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 mb-6 sm:mb-8">
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-sm font-medium text-gray-700">سال مورد نظر:</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white min-w-[140px]"
            >
              {YEARS.map(y => (
                <option key={y} value={y}>سال {y}</option>
              ))}
            </select>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8 lg:mb-10">
          <SimpleKpiCard
            title="مجموع اشتراک‌کنندگان"
            value={yearData.applicants.toLocaleString('fa-IR')}
            icon="👥"
            color="blue"
          />
          <SimpleKpiCard
            title="تعداد کامیاب‌ها"
            value={yearData.passed.toLocaleString('fa-IR')}
            icon="✅"
            color="green"
          />
          <SimpleKpiCard
            title="نرخ کامیابی"
            value={`${parseFloat(passRate).toLocaleString('fa-IR')}%`}
            icon="📈"
            color="purple"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8 lg:mb-10">
          <TimeTrendChart data={SAMPLE_DATA} />
          <YearComparisonChart data={SAMPLE_DATA} />
        </div>

        {/* Line Graph */}
        <div className="mb-6 sm:mb-8 lg:mb-10">
          <TimeLineGraph data={SAMPLE_DATA} />
        </div>

        {/* Data Table */}
        <div className="relative bg-gradient-to-br from-green-100 to-sky-100 rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
            <h3 className="text-base sm:text-lg font-bold text-gray-800">نتایج سالانه</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">سال</th>
                  <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">اشتراک‌کنندگان</th>
                  <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">کامیاب</th>
                  <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">ناکام</th>
                  <th className="py-3 px-3 sm:py-4 sm:px-4 text-right font-semibold text-gray-700">نرخ کامیابی</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_DATA.map((data) => {
                  const rate = ((data.passed / data.applicants) * 100).toFixed(1);
                  const isSelected = data.year === selectedYear;
                  return (
                    <tr
                      key={data.year}
                      className={`border-b border-gray-100 transition-colors cursor-pointer ${
                        isSelected ? 'bg-blue-50' : 'hover:bg-gray-50'
                      }`}
                      onClick={() => setSelectedYear(data.year)}
                    >
                      <td className="py-3 px-3 sm:py-4 sm:px-4 font-medium text-gray-900">{data.year}</td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4 text-gray-600 tabular-nums">{data.applicants.toLocaleString('fa-IR')}</td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4 text-emerald-700 font-medium tabular-nums">{data.passed.toLocaleString('fa-IR')}</td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4 text-red-600 font-medium tabular-nums">{data.failed.toLocaleString('fa-IR')}</td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          parseFloat(rate) >= 40 ? 'bg-green-100 text-green-800' :
                          parseFloat(rate) >= 35 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {parseFloat(rate).toLocaleString('fa-IR')}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeAnalysisPage;
