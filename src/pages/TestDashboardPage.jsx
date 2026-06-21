import React from 'react';

const TestDashboardPage = () => {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-light text-gray-900 mb-3">داشبورد تحلیل نتایج</h1>
          <p className="text-gray-600 text-lg">این یک صفحه تست داشبورد با Tailwind CSS است.</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">کارت‌های KPI</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">تعداد اشتراک‌کنندگان</h3>
              <p className="text-3xl font-bold text-blue-600">125,432</p>
            </div>
            <div className="bg-green-50 rounded-lg p-6 border border-green-200">
              <h3 className="text-lg font-semibold text-green-800 mb-2">کامیاب</h3>
              <p className="text-3xl font-bold text-green-600">45,231</p>
            </div>
            <div className="bg-red-50 rounded-lg p-6 border border-red-200">
              <h3 className="text-lg font-semibold text-red-800 mb-2">ناکام</h3>
              <p className="text-3xl font-bold text-red-600">80,201</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-6 border border-purple-200">
              <h3 className="text-lg font-semibold text-purple-800 mb-2">نرخ کامیابی</h3>
              <p className="text-3xl font-bold text-purple-600">36.1%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestDashboardPage;
