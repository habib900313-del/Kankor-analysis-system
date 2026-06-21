import React from 'react';
import SimpleKpiCard from '../components/SimpleKpiCard';

const GenderAnalysisPage = () => {
  
  const genderData = [
    { category: 'مجموع مردان', applicants: 89234, passed: 35678, rate: '40.0%', color: 'blue' },
    { category: 'مجموع زنان', applicants: 56789, passed: 19876, rate: '35.0%', color: 'purple' },
    { category: 'مجموع کل', applicants: 146023, passed: 55554, rate: '38.0%', color: 'green' },
  ];

  const provinceBreakdown = [
    { province: 'کابل', men: 25432, women: 19799, menRate: '42.1%', womenRate: '37.8%' },
    { province: 'هرات', men: 16234, women: 12222, menRate: '41.3%', womenRate: '36.9%' },
    { province: 'بلخ', men: 18234, women: 13000, menRate: '40.8%', womenRate: '38.2%' },
    { province: 'قندهار', men: 12345, women: 7531, menRate: '35.7%', womenRate: '31.2%' },
    { province: 'ننگرهار', men: 13456, women: 8889, menRate: '39.2%', womenRate: '33.8%' },
    { province: 'غزنی', men: 9876, women: 5802, menRate: '36.4%', womenRate: '28.9%' },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900 mb-3">تحلیل نسبت به جنسیت</h1>
          <p className="text-gray-600 text-base sm:text-lg">تحلیل نتایج کانکور بر اساس جنسیت در ولایات مختلف</p>
        </div>

        {/* Summary KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-10 lg:mb-12">
          {genderData.map((data, index) => (
            <SimpleKpiCard
              key={index}
              title={data.category}
              value={`${data.applicants.toLocaleString()} (${data.rate})`}
              icon={data.category.includes('مردان') ? '👨' : data.category.includes('زنان') ? '👩' : '👥'}
              color={data.color}
            />
          ))}
        </div>

        {/* Gender Comparison Table */}
        <div className="relative bg-gradient-to-br from-green-100 to-sky-100 rounded-2xl shadow-md border border-gray-100 p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8 overflow-hidden">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6">مقایسه نتایج بر اساس جنسیت و ولایت</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-right py-3 px-3 sm:py-4 sm:px-4 text-sm font-semibold text-gray-700">ولایت</th>
                  <th className="text-right py-3 px-3 sm:py-4 sm:px-4 text-sm font-semibold text-gray-700">مردان</th>
                  <th className="text-right py-3 px-3 sm:py-4 sm:px-4 text-sm font-semibold text-gray-700">نرخ مردان</th>
                  <th className="text-right py-3 px-3 sm:py-4 sm:px-4 text-sm font-semibold text-gray-700">زنان</th>
                  <th className="text-right py-3 px-3 sm:py-4 sm:px-4 text-sm font-semibold text-gray-700">نرخ زنان</th>
                  <th className="text-right py-3 px-3 sm:py-4 sm:px-4 text-sm font-semibold text-gray-700">تفاوت</th>
                </tr>
              </thead>
              <tbody>
                {provinceBreakdown.map((data, index) => {
                  const menRateNum = parseFloat(data.menRate);
                  const womenRateNum = parseFloat(data.womenRate);
                  const difference = (menRateNum - womenRateNum).toFixed(1);
                  
                  return (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-3 sm:py-4 sm:px-4 text-sm font-medium text-gray-900">{data.province}</td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4 text-sm text-gray-600">{data.men.toLocaleString()}</td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {data.menRate}
                        </span>
                      </td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4 text-sm text-gray-600">{data.women.toLocaleString()}</td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                          {data.womenRate}
                        </span>
                      </td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          parseFloat(difference) >= 5 ? 'bg-red-100 text-red-800' :
                          parseFloat(difference) >= 2 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          +{difference}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Gender Distribution Chart Placeholder */}
      {/* Gender Distribution Chart */}
<div className="bg-gradient-to-br from-green-100 to-sky-100 rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8">
  
  <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">
    نمودار توزیع جنسیتی
  </h2>

  <p className="text-sm text-gray-600 mb-6">
    مقایسه اشتراک‌کنندگان بر اساس جنسیت
  </p>

  {/* Data */}
  <div className="space-y-6">

    {/* Male */}
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-gray-700">
          ذکور
        </span>

        <span className="text-sm text-gray-600">
          ۶۵٪
        </span>
      </div>

      <div className="w-full bg-white/60 rounded-full h-5 overflow-hidden">
        <div
          className="bg-blue-500 h-5 rounded-full transition-all duration-500 hover:bg-blue-600"
          style={{ width: "65%" }}
        ></div>
      </div>
    </div>

    {/* Female */}
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-gray-700">
          اناث
        </span>

        <span className="text-sm text-gray-600">
          ۳۵٪
        </span>
      </div>

      <div className="w-full bg-white/60 rounded-full h-5 overflow-hidden">
        <div
          className="bg-pink-500 h-5 rounded-full transition-all duration-500 hover:bg-pink-600"
          style={{ width: "35%" }}
        ></div>
      </div>
    </div>

  </div>

  {/* Summary Cards */}
  <div className="grid grid-cols-2 gap-4 mt-8">

    <div className="bg-white/70 rounded-xl p-4 text-center shadow-sm">
      <h3 className="text-2xl font-bold text-blue-600">
        ۶۵٪
      </h3>

      <p className="text-sm text-gray-600 mt-1">
        ذکور
      </p>
    </div>

    <div className="bg-white/70 rounded-xl p-4 text-center shadow-sm">
      <h3 className="text-2xl font-bold text-pink-600">
        ۳۵٪
      </h3>

      <p className="text-sm text-gray-600 mt-1">
        اناث
      </p>
    </div>

  </div>

</div>
      </div>
    </div>
  );
};

export default GenderAnalysisPage;
