import React, { useState } from 'react';
import { HiOutlineMapPin } from 'react-icons/hi2';
import AfghanistanMap from '../components/AfghanistanMap';
import SimpleKpiCard from '../components/SimpleKpiCard';

const GeographicAnalysisPage = () => {
  const [selectedProvince, setSelectedProvince] = useState(null);

  const provinceData = {
    'Kabul': { faName: 'کابل', applicants: 45231, passed: 18234, rate: 40.3, avgScore: 215 },
    'Herat': { faName: 'هرات', applicants: 28456, passed: 11234, rate: 39.5, avgScore: 208 },
    'Balkh': { faName: 'بلخ', applicants: 31234, passed: 12456, rate: 39.9, avgScore: 210 },
    'Kandahar': { faName: 'قندهار', applicants: 19876, passed: 6789, rate: 34.2, avgScore: 195 },
    'Nangarhar': { faName: 'ننگرهار', applicants: 22345, passed: 8234, rate: 36.9, avgScore: 202 },
    'Ghazni': { faName: 'غزنی', applicants: 15678, passed: 5234, rate: 33.4, avgScore: 194 },
    'Badakhshan': { faName: 'بدخشان', applicants: 12345, passed: 4567, rate: 37.0, avgScore: 203 },
    'Takhar': { faName: 'تخار', applicants: 9876, passed: 3456, rate: 35.0, avgScore: 198 },
    'Kunduz': { faName: 'کندز', applicants: 11234, passed: 4123, rate: 36.7, avgScore: 201 },
    'Jawzjan': { faName: 'جوزجان', applicants: 8765, passed: 2890, rate: 33.0, avgScore: 193 },
    'Faryab': { faName: 'فاریاب', applicants: 10234, passed: 3567, rate: 34.9, avgScore: 197 },
    'Badghis': { faName: 'بادغیس', applicants: 6543, passed: 1987, rate: 30.4, avgScore: 188 },
    'Hirat': { faName: 'هرات', applicants: 28456, passed: 11234, rate: 39.5, avgScore: 208 },
    'Nimroz': { faName: 'نيمروز', applicants: 4321, passed: 1234, rate: 28.6, avgScore: 182 },
    'Farah': { faName: 'فراه', applicants: 5678, passed: 1678, rate: 29.6, avgScore: 185 },
    'Kunar': { faName: 'کنر', applicants: 7890, passed: 2890, rate: 36.6, avgScore: 200 },
    'Nuristan': { faName: 'نورستان', applicants: 3456, passed: 1123, rate: 32.5, avgScore: 192 },
    'Khost': { faName: 'خوست', applicants: 13456, passed: 4567, rate: 33.9, avgScore: 196 },
    'Paktya': { faName: 'پکتیا', applicants: 11234, passed: 3890, rate: 34.6, avgScore: 198 },
    'Paktika': { faName: 'پکتیکا', applicants: 7654, passed: 2345, rate: 30.6, avgScore: 189 },
    'Zabul': { faName: 'زابل', applicants: 5432, passed: 1567, rate: 28.8, avgScore: 183 },
    'Hilmand': { faName: 'هلمند', applicants: 9876, passed: 3234, rate: 32.7, avgScore: 191 },
    'Uruzgan': { faName: 'ارزگان', applicants: 4321, passed: 1234, rate: 28.6, avgScore: 182 },
    'Panjshayr': { faName: 'پنجشیر', applicants: 4567, passed: 1987, rate: 43.5, avgScore: 220 },
    'Laghman': { faName: 'لغمان', applicants: 6789, passed: 2456, rate: 36.2, avgScore: 199 },
    'Logar': { faName: 'لوگر', applicants: 7890, passed: 2789, rate: 35.3, avgScore: 197 },
    'Kapisa': { faName: 'کاپیسا', applicants: 5678, passed: 2123, rate: 37.4, avgScore: 204 },
    'Wardak': { faName: 'وردک', applicants: 6543, passed: 2234, rate: 34.1, avgScore: 195 },
    'Bamyan': { faName: 'بامیان', applicants: 6789, passed: 2890, rate: 42.6, avgScore: 218 },
    'Parwan': { faName: 'پروان', applicants: 8765, passed: 3345, rate: 38.2, avgScore: 206 },
    'Sari Pul': { faName: 'سرپل', applicants: 7654, passed: 2567, rate: 33.5, avgScore: 194 },
    'Ghor': { faName: 'غور', applicants: 5432, passed: 1678, rate: 30.9, avgScore: 190 },
    'Baghlan': { faName: 'بغلان', applicants: 9876, passed: 3567, rate: 36.1, avgScore: 199 },
    'Samangan': { faName: 'سمنگان', applicants: 6789, passed: 2345, rate: 34.5, avgScore: 196 },
    'Daykundi': { faName: 'دایکندی', applicants: 4567, passed: 1567, rate: 34.3, avgScore: 195 },
  };

  const totalApplicants = Object.values(provinceData).reduce((sum, p) => sum + p.applicants, 0);
  const totalPassed = Object.values(provinceData).reduce((sum, p) => sum + p.passed, 0);
  const overallRate = ((totalPassed / totalApplicants) * 100).toFixed(1);

  const selectedData = selectedProvince ? provinceData[selectedProvince] : null;

  const legendItems = [
    { label: 'عالی (۴۵٪+)', color: '#166534', range: '45%+' },
    { label: 'خوب (۳۸٪ - ۴۵٪)', color: '#15803d', range: '38%-45%' },
    { label: 'متوسط (۳۰٪ - ۳۸٪)', color: '#22c55e', range: '30%-38%' },
    { label: 'ضعیف (۲۲٪ - ۳۰٪)', color: '#ca8a04', range: '22%-30%' },
    { label: 'بسیار ضعیف (زیر ۲۲٪)', color: '#dc2626', range: '<22%' },
  ];

  return (
    <div className="font-[Vazirmatn] bg-gradient-to-br from-gray-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900 mb-3">تحلیل جغرافیایی</h1>
          <p className="text-gray-600 text-base sm:text-lg">تحلیل نتایج کانکور بر اساس موقعیت جغرافیایی ولایات</p>
        </div>

        {/* Summary KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-10 lg:mb-12">
          <SimpleKpiCard
            title="مجموع اشتراک‌کنندگان"
            value={totalApplicants.toLocaleString()}
            icon="👥"
            color="blue"
          />
          <SimpleKpiCard
            title="مجموع کامیابان"
            value={totalPassed.toLocaleString()}
            icon="✅"
            color="green"
          />
          <SimpleKpiCard
            title="نرخ کامیابی کل"
            value={`${overallRate}%`}
            icon="📈"
            color="purple"
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Map Section */}
          <div className="xl:col-span-2">
            <div className="bg-gradient-to-br from-green-100 to-sky-100 rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4 sm:mb-6 flex-wrap gap-2">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">نقشه تعاملی افغانستان</h2>
                <p className="text-sm text-gray-500">
                  {selectedProvince
                    ? `ولایت انتخاب شده: ${selectedData?.faName || selectedProvince}`
                    : 'یک ولایت را انتخاب کنید'}
                </p>
              </div>

              <div className="overflow-x-auto">
                <AfghanistanMap
                  className="w-full min-w-[600px]"
                  onProvinceClick={(name) => setSelectedProvince(name === selectedProvince ? null : name)}
                  selectedProvince={selectedProvince}
                  provinceData={provinceData}
                />
              </div>

              {/* Legend */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                {legendItems.map((item) => (
                  <div key={item.range} className="flex items-center gap-2">
                    <div
                      className="w-4 h-4 rounded border border-gray-300"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-gray-600">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Selected Province Stats */}
          <div className="xl:col-span-1">
            <div className="bg-gradient-to-br from-green-100 to-sky-100 rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-6">
                {selectedData ? selectedData.faName : 'جزئیات ولایت'}
              </h2>

              {selectedData ? (
                <div className="space-y-5">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-sm text-blue-600 mb-1">تعداد اشتراک‌کنندگان</p>
                    <p className="text-2xl font-bold text-blue-900">
                      {selectedData.applicants.toLocaleString()}
                    </p>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4">
                    <p className="text-sm text-green-600 mb-1">تعداد کامیابان</p>
                    <p className="text-2xl font-bold text-green-900">
                      {selectedData.passed.toLocaleString()}
                    </p>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <p className="text-sm text-purple-600 mb-1">نرخ کامیابی</p>
                    <p className="text-2xl font-bold text-purple-900">
                      {selectedData.rate}%
                    </p>
                    <div className="mt-2 w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="h-2.5 rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.min(selectedData.rate, 100)}%`,
                          backgroundColor:
                            selectedData.rate >= 45 ? '#166534' :
                            selectedData.rate >= 38 ? '#15803d' :
                            selectedData.rate >= 30 ? '#22c55e' :
                            selectedData.rate >= 22 ? '#ca8a04' : '#dc2626'
                        }}
                      />
                    </div>
                  </div>

                  <div className="bg-orange-50 rounded-lg p-4">
                    <p className="text-sm text-orange-600 mb-1">میانگین نمره</p>
                    <p className="text-2xl font-bold text-orange-900">
                      {selectedData.avgScore}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                    <HiOutlineMapPin className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500">
                    برای مشاهده جزئیات، یک ولایت را روی نقشه انتخاب کنید.
                  </p>
                </div>
              )}
            </div>

            {/* Top Provinces */}
            <div className="bg-gradient-to-br from-green-100 to-sky-100 rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">برترین ولایت‌ها</h2>
              <div className="space-y-3">
                {Object.entries(provinceData)
                  .sort(([, a], [, b]) => b.rate - a.rate)
                  .slice(0, 5)
                  .map(([name, data], index) => (
                    <div
                      key={name}
                      className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                        selectedProvince === name ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                      }`}
                      onClick={() => setSelectedProvince(name === selectedProvince ? null : name)}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 flex items-center justify-center bg-gray-100 rounded-full text-xs font-bold text-gray-600">
                          {index + 1}
                        </span>
                        <span className="text-sm font-medium text-gray-800">{data.faName}</span>
                      </div>
                      <span className="text-sm font-bold text-gray-700">{data.rate}%</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeographicAnalysisPage;
