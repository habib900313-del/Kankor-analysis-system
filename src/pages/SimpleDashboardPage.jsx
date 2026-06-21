import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlineBuildingLibrary, HiOutlineMagnifyingGlass, HiOutlineMap } from 'react-icons/hi2';
import SimpleKpiCard from '../components/SimpleKpiCard';
import AfghanistanMap from '../components/AfghanistanMap';

const SimpleDashboardPage = () => {
  const navigate = useNavigate();
  const [selectedProvince, setSelectedProvince] = useState(null);

  const kpiData = [
    { title: 'تعداد اشتراک‌کنندگان', value: '125,432', icon: '👥', color: 'blue' },
    { title: 'کامیاب', value: '45,231', icon: '✅', color: 'green' },
    { title: 'ناکام', value: '80,201', icon: '❌', color: 'red' },
    { title: 'نرخ کامیابی', value: '36.1%', icon: '📈', color: 'purple' },
  ];

  const provinceData = {
    'Kabul': { faName: 'کابل', rate: 40.3 },
    'Herat': { faName: 'هرات', rate: 39.5 },
    'Balkh': { faName: 'بلخ', rate: 39.9 },
    'Kandahar': { faName: 'قندهار', rate: 34.2 },
    'Nangarhar': { faName: 'ننگرهار', rate: 36.9 },
    'Ghazni': { faName: 'غزنی', rate: 33.4 },
    'Badakhshan': { faName: 'بدخشان', rate: 37.0 },
    'Takhar': { faName: 'تخار', rate: 35.0 },
    'Kunduz': { faName: 'کندز', rate: 36.7 },
    'Jawzjan': { faName: 'جوزجان', rate: 33.0 },
    'Faryab': { faName: 'فاریاب', rate: 34.9 },
    'Badghis': { faName: 'بادغیس', rate: 30.4 },
    'Hirat': { faName: 'هرات', rate: 39.5 },
    'Nimroz': { faName: 'نيمروز', rate: 28.6 },
    'Farah': { faName: 'فراه', rate: 29.6 },
    'Kunar': { faName: 'کنر', rate: 36.6 },
    'Nuristan': { faName: 'نورستان', rate: 32.5 },
    'Khost': { faName: 'خوست', rate: 33.9 },
    'Paktya': { faName: 'پکتیا', rate: 34.6 },
    'Paktika': { faName: 'پکتیکا', rate: 30.6 },
    'Zabul': { faName: 'زابل', rate: 28.8 },
    'Hilmand': { faName: 'هلمند', rate: 32.7 },
    'Uruzgan': { faName: 'ارزگان', rate: 28.6 },
    'Panjshayr': { faName: 'پنجشیر', rate: 43.5 },
    'Laghman': { faName: 'لغمان', rate: 36.2 },
    'Logar': { faName: 'لوگر', rate: 35.3 },
    'Kapisa': { faName: 'کاپیسا', rate: 37.4 },
    'Wardak': { faName: 'وردک', rate: 34.1 },
    'Bamyan': { faName: 'بامیان', rate: 42.6 },
    'Parwan': { faName: 'پروان', rate: 38.2 },
    'Sari Pul': { faName: 'سرپل', rate: 33.5 },
    'Ghor': { faName: 'غور', rate: 30.9 },
    'Baghlan': { faName: 'بغلان', rate: 36.1 },
    'Samangan': { faName: 'سمنگان', rate: 34.5 },
    'Daykundi': { faName: 'دایکندی', rate: 34.3 },
  };

  const legendItems = [
    { label: 'عالی', color: '#166534' },
    { label: 'خوب', color: '#15803d' },
    { label: 'متوسط', color: '#22c55e' },
    { label: 'ضعیف', color: '#ca8a04' },
    { label: 'بسیار ضعیف', color: '#dc2626' },
  ];

  const handleProvinceClick = (provinceName) => {
    setSelectedProvince(provinceName === selectedProvince ? null : provinceName);
  };

  const handleViewProvinceDetail = () => {
    if (selectedProvince) {
      navigate(`/province-analysis?province=${encodeURIComponent(selectedProvince)}`);
    }
  };

  const selectedInfo = selectedProvince ? provinceData[selectedProvince] : null;

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900 mb-3">داشبورد تحلیل نتایج</h1>
          <p className="text-gray-600 text-base sm:text-lg">سیستم تحلیل نتایج کانکور</p>
        </div>

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8 lg:mb-10">
          {kpiData.map((kpi, index) => (
            <SimpleKpiCard
              key={index}
              title={kpi.title}
              value={kpi.value}
              icon={kpi.icon}
              color={kpi.color}
            />
          ))}
        </div>

        {/* Map Section */}
        <div className="bg-gradient-to-br from-green-100 to-sky-100 rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 mb-6 sm:mb-8 lg:mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">نقشه تحلیلی ولایات</h2>
              <p className="text-gray-500 text-sm mt-1">
                سطح تحصیلی ولایت‌ها بر اساس نرخ کامیابی
              </p>
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              {legendItems.map((item) => (
                <div key={item.label} className="flex items-center gap-1.5">
                  <div
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs text-gray-600">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col xl:flex-row gap-6">
            {/* Map */}
            <div className="flex-1 overflow-x-auto">
              <AfghanistanMap
                className="w-full min-w-[500px]"
                onProvinceClick={handleProvinceClick}
                selectedProvince={selectedProvince}
                provinceData={provinceData}
              />
            </div>

            {/* Selected Province Mini Card */}
            <div className="xl:w-64 shrink-0">
              {selectedInfo ? (
                <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{selectedInfo.faName}</h3>
                  <p className="text-sm text-gray-500 mb-4">{selectedProvince}</p>

                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-500">نرخ کامیابی</p>
                      <p className="text-xl font-bold text-gray-900">{selectedInfo.rate}%</p>
                      <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full"
                          style={{
                            width: `${Math.min(selectedInfo.rate, 100)}%`,
                            backgroundColor:
                              selectedInfo.rate >= 45 ? '#166534' :
                              selectedInfo.rate >= 38 ? '#15803d' :
                              selectedInfo.rate >= 30 ? '#22c55e' :
                              selectedInfo.rate >= 22 ? '#ca8a04' : '#dc2626'
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleViewProvinceDetail}
                    className="mt-5 w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    مشاهده جزئیات ولایت
                  </button>
                </div>
              ) : (
                <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full mb-3">
                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-500">روی یک ولایت کلیک کنید</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Links / Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow cursor-pointer"
               onClick={() => navigate('/province-analysis')}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <HiOutlineBuildingLibrary className="w-6 h-6 text-emerald-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">تحلیل ولایات</h3>
                <p className="text-sm text-gray-500 mt-0.5">مقایسه نتایج بر اساس ولایت</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow cursor-pointer"
               onClick={() => navigate('/data-search')}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <HiOutlineMagnifyingGlass className="w-6 h-6 text-blue-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">جستجوی داده‌ها</h3>
                <p className="text-sm text-gray-500 mt-0.5">جستجو و فیلتر نتایج</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow cursor-pointer"
               onClick={() => navigate('/geographic-analysis')}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <HiOutlineMap className="w-6 h-6 text-purple-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">تحلیل جغرافیایی</h3>
                <p className="text-sm text-gray-500 mt-0.5">نقشه تعاملی و جزئیات</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimpleDashboardPage;
