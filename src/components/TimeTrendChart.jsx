import React from 'react';

const TimeTrendChart = ({ data }) => {
  // Calculate totals and averages
  const totalApplicants = data.reduce((sum, item) => sum + item.applicants, 0);
  const totalPassed = data.reduce((sum, item) => sum + item.passed, 0);
  const totalFailed = data.reduce((sum, item) => sum + item.failed, 0);
  const avgPassRate = data.reduce((sum, item) => sum + (item.passed / item.applicants) * 100, 0) / data.length;

  // Get bar width percentage based on maximum value
  const maxApplicants = Math.max(...data.map(d => d.applicants));
  const getBarWidth = (value) => `${(value / maxApplicants) * 100}%`;

  return (
    <div className="font-[Vazirmatn] bg-gradient-to-br from-indigo-100 to-slate-100 rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
          تحلیل زمانی نتایج کانکور
        </h2>
        <p className="text-sm text-gray-600 mt-2">
          مقایسه اشتراک، کامیابی، ناکامی و نرخ قبولی در سال‌های مختلف
        </p>
      </div>

      {/* Chart Area */}
      <div className="space-y-6">
        {data.map((yearData) => {
          const passRate = ((yearData.passed / yearData.applicants) * 100).toFixed(0);
          return (
            <div key={yearData.year} className="bg-white/70 rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800">
                  سال {yearData.year}
                </h3>
                <span className="text-sm text-gray-500">
                  نرخ قبولی: {passRate}٪
                </span>
              </div>

              <div className="space-y-4">
                {/* اشتراک */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>اشتراک</span>
                    <span>{yearData.applicants.toLocaleString('fa-IR')}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-blue-600 h-4 rounded-full"
                      style={{ width: getBarWidth(yearData.applicants) }}
                    ></div>
                  </div>
                </div>

                {/* کامیاب */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>کامیاب</span>
                    <span>{yearData.passed.toLocaleString('fa-IR')}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-green-600 h-4 rounded-full"
                      style={{ width: getBarWidth(yearData.passed) }}
                    ></div>
                  </div>
                </div>

                {/* ناکام */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>ناکام</span>
                    <span>{yearData.failed.toLocaleString('fa-IR')}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-red-500 h-4 rounded-full"
                      style={{ width: getBarWidth(yearData.failed) }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        <div className="bg-white/80 rounded-xl p-4 text-center shadow-sm">
          <h3 className="text-2xl font-bold text-blue-700">
            {totalApplicants.toLocaleString('fa-IR')}
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            مجموع اشتراک
          </p>
        </div>

        <div className="bg-white/80 rounded-xl p-4 text-center shadow-sm">
          <h3 className="text-2xl font-bold text-green-700">
            {totalPassed.toLocaleString('fa-IR')}
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            مجموع کامیاب
          </p>
        </div>

        <div className="bg-white/80 rounded-xl p-4 text-center shadow-sm">
          <h3 className="text-2xl font-bold text-red-600">
            {totalFailed.toLocaleString('fa-IR')}
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            مجموع ناکام
          </p>
        </div>

        <div className="bg-white/80 rounded-xl p-4 text-center shadow-sm">
          <h3 className="text-2xl font-bold text-indigo-700">
            {avgPassRate.toFixed(0)}٪
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            میانگین نرخ قبولی
          </p>
        </div>
      </div>
    </div>
  );
};

export default TimeTrendChart;
