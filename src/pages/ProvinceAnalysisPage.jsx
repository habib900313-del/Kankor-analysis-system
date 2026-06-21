import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import SimpleKpiCard from '../components/SimpleKpiCard';
import AfghanistanMap from '../components/AfghanistanMap';

const ALL_PROVINCES = [
  { province: 'Kabul', faName: 'کابل', applicants: 45231, passed: 18234, rate: '40.3%', avgScore: 312, topSchool: 'لیسه حبیبیه', color: 'blue' },
  { province: 'Herat', faName: 'هرات', applicants: 28456, passed: 11234, rate: '39.5%', avgScore: 305, topSchool: 'لیسه سلطان غیاث الدین', color: 'green' },
  { province: 'Balkh', faName: 'بلخ', applicants: 31234, passed: 12456, rate: '39.9%', avgScore: 308, topSchool: 'لیسه بلخ مرکزی', color: 'purple' },
  { province: 'Kandahar', faName: 'قندهار', applicants: 19876, passed: 6789, rate: '34.2%', avgScore: 292, topSchool: 'لیسه عالی قندهار', color: 'red' },
  { province: 'Nangarhar', faName: 'ننگرهار', applicants: 22345, passed: 8234, rate: '36.9%', avgScore: 298, topSchool: 'لیسه ننگرهار مرکزی', color: 'blue' },
  { province: 'Ghazni', faName: 'غزنی', applicants: 15678, passed: 5234, rate: '33.4%', avgScore: 289, topSchool: 'لیسه غزنی مرکزی', color: 'green' },
  { province: 'Badakhshan', faName: 'بدخشان', applicants: 14230, passed: 5265, rate: '37.0%', avgScore: 294, topSchool: 'لیسه بدخشان مرکزی', color: 'blue' },
  { province: 'Takhar', faName: 'تخار', applicants: 12890, passed: 4512, rate: '35.0%', avgScore: 287, topSchool: 'لیسه تخار مرکزی', color: 'green' },
  { province: 'Kunduz', faName: 'کندز', applicants: 15432, passed: 5662, rate: '36.7%', avgScore: 291, topSchool: 'لیسه کندز مرکزی', color: 'purple' },
  { province: 'Jawzjan', faName: 'جوزجان', applicants: 9876, passed: 3259, rate: '33.0%', avgScore: 281, topSchool: 'لیسه جوزجان مرکزی', color: 'red' },
  { province: 'Faryab', faName: 'فاریاب', applicants: 11345, passed: 3959, rate: '34.9%', avgScore: 286, topSchool: 'لیسه فاریاب مرکزی', color: 'yellow' },
  { province: 'Badghis', faName: 'بادغیس', applicants: 7654, passed: 2327, rate: '30.4%', avgScore: 274, topSchool: 'لیسه بادغیس مرکزی', color: 'red' },
  { province: 'Hirat', faName: 'هرات', applicants: 28456, passed: 11234, rate: '39.5%', avgScore: 305, topSchool: 'لیسه سلطان غیاث الدین', color: 'green' },
  { province: 'Nimroz', faName: 'نیمروز', applicants: 5432, passed: 1553, rate: '28.6%', avgScore: 268, topSchool: 'لیسه نیمروز مرکزی', color: 'red' },
  { province: 'Farah', faName: 'فراه', applicants: 6789, passed: 2010, rate: '29.6%', avgScore: 271, topSchool: 'لیسه فراه مرکزی', color: 'red' },
  { province: 'Kunar', faName: 'کنر', applicants: 8765, passed: 3208, rate: '36.6%', avgScore: 293, topSchool: 'لیسه کنر مرکزی', color: 'blue' },
  { province: 'Nuristan', faName: 'نورستان', applicants: 6543, passed: 2126, rate: '32.5%', avgScore: 282, topSchool: 'لیسه نورستان مرکزی', color: 'green' },
  { province: 'Khost', faName: 'خوست', applicants: 10987, passed: 3725, rate: '33.9%', avgScore: 284, topSchool: 'لیسه خوست مرکزی', color: 'green' },
  { province: 'Paktya', faName: 'پکتیا', applicants: 9876, passed: 3417, rate: '34.6%', avgScore: 285, topSchool: 'لیسه پکتیا مرکزی', color: 'yellow' },
  { province: 'Paktika', faName: 'پکتیکا', applicants: 7654, passed: 2342, rate: '30.6%', avgScore: 275, topSchool: 'لیسه پکتیکا مرکزی', color: 'red' },
  { province: 'Zabul', faName: 'زابل', applicants: 6543, passed: 1884, rate: '28.8%', avgScore: 269, topSchool: 'لیسه زابل مرکزی', color: 'red' },
  { province: 'Hilmand', faName: 'هلمند', applicants: 12345, passed: 4037, rate: '32.7%', avgScore: 283, topSchool: 'لیسه هلمند مرکزی', color: 'green' },
  { province: 'Uruzgan', faName: 'ارزگان', applicants: 5432, passed: 1553, rate: '28.6%', avgScore: 268, topSchool: 'لیسه ارزگان مرکزی', color: 'red' },
  { province: 'Panjshayr', faName: 'پنجشیر', applicants: 7890, passed: 3432, rate: '43.5%', avgScore: 318, topSchool: 'لیسه پنجشیر مرکزی', color: 'blue' },
  { province: 'Laghman', faName: 'لغمان', applicants: 9876, passed: 3575, rate: '36.2%', avgScore: 290, topSchool: 'لیسه لغمان مرکزی', color: 'blue' },
  { province: 'Logar', faName: 'لوگر', applicants: 8765, passed: 3094, rate: '35.3%', avgScore: 288, topSchool: 'لیسه لوگر مرکزی', color: 'green' },
  { province: 'Kapisa', faName: 'کاپیسا', applicants: 7654, passed: 2862, rate: '37.4%', avgScore: 295, topSchool: 'لیسه کاپیسا مرکزی', color: 'blue' },
  { province: 'Wardak', faName: 'وردک', applicants: 8765, passed: 2989, rate: '34.1%', avgScore: 285, topSchool: 'لیسه وردک مرکزی', color: 'yellow' },
  { province: 'Bamyan', faName: 'بامیان', applicants: 6789, passed: 2892, rate: '42.6%', avgScore: 315, topSchool: 'لیسه بامیان مرکزی', color: 'blue' },
  { province: 'Parwan', faName: 'پروان', applicants: 9876, passed: 3773, rate: '38.2%', avgScore: 301, topSchool: 'لیسه پروان مرکزی', color: 'green' },
  { province: 'Sari Pul', faName: 'سرپل', applicants: 7654, passed: 2564, rate: '33.5%', avgScore: 280, topSchool: 'لیسه سرپل مرکزی', color: 'green' },
  { province: 'Ghor', faName: 'غور', applicants: 6543, passed: 2022, rate: '30.9%', avgScore: 273, topSchool: 'لیسه غور مرکزی', color: 'red' },
  { province: 'Baghlan', faName: 'بغلان', applicants: 10987, passed: 3966, rate: '36.1%', avgScore: 292, topSchool: 'لیسه بغلان مرکزی', color: 'blue' },
  { province: 'Samangan', faName: 'سمنگان', applicants: 8765, passed: 3024, rate: '34.5%', avgScore: 286, topSchool: 'لیسه سمنگان مرکزی', color: 'yellow' },
  { province: 'Daykundi', faName: 'دایکندی', applicants: 7654, passed: 2625, rate: '34.3%', avgScore: 284, topSchool: 'لیسه دایکندی مرکزی', color: 'green' },
];

const ProvinceAnalysisPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortKey, setSortKey] = useState('applicants');
  const [sortDir, setSortDir] = useState('desc');

  const selectedProvinceKey = searchParams.get('province');
  const selectedProvince = ALL_PROVINCES.find(p => p.province === selectedProvinceKey) || null;

  const totalApplicants = ALL_PROVINCES.reduce((sum, p) => sum + p.applicants, 0);
  const totalPassed = ALL_PROVINCES.reduce((sum, p) => sum + p.passed, 0);
  const overallRate = ((totalPassed / totalApplicants) * 100).toFixed(1);

  const rankMap = useMemo(() => {
    const sorted = [...ALL_PROVINCES].sort((a, b) => parseFloat(b.rate) - parseFloat(a.rate));
    const map = {};
    sorted.forEach((p, idx) => { map[p.province] = idx + 1; });
    return map;
  }, []);

  const sortedProvinces = useMemo(() => {
    const list = [...ALL_PROVINCES];
    list.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'string') {
        return sortDir === 'asc' ? av.localeCompare(bv, 'fa') : bv.localeCompare(av, 'fa');
      }
      return sortDir === 'asc' ? av - bv : bv - av;
    });
    return list;
  }, [sortKey, sortDir]);

  const handleSort = (key) => {
    setSortKey(prev => prev === key ? prev : key);
    setSortDir(prev => sortKey === key ? (prev === 'asc' ? 'desc' : 'asc') : 'desc');
  };

  const SortIcon = ({ col }) => {
    if (sortKey !== col) return <span className="text-gray-300 mr-1">↕</span>;
    return <span className="text-blue-600 mr-1">{sortDir === 'asc' ? '↑' : '↓'}</span>;
  };

  const clearSelection = () => {
    setSearchParams({});
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white min-h-screen" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Header */}
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900 mb-3">تحلیل نسبت به ولایات</h1>
          <p className="text-gray-600 text-base sm:text-lg">تحلیل نتایج کانکور بر اساس ولایات مختلف افغانستان</p>
        </div>

        {/* Selected Province Detail */}
        {selectedProvince && (
          <div className="bg-gradient-to-br from-green-100 to-sky-100 rounded-xl shadow-sm border border-blue-200 p-4 sm:p-6 mb-6 sm:mb-8 lg:mb-10 relative">
            <button
              onClick={clearSelection}
              className="absolute top-4 left-4 text-sm text-gray-500 hover:text-gray-700 border border-gray-200 rounded-lg px-3 py-1"
            >
              ✕ بستن
            </button>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{selectedProvince.faName}</h2>
            <p className="text-sm text-gray-500 mb-6">جزئیات ولایت {selectedProvince.faName}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <SimpleKpiCard
                title="اشتراک‌کنندگان"
                value={selectedProvince.applicants.toLocaleString('fa-IR')}
                icon="👥"
                color="blue"
              />
              <SimpleKpiCard
                title="کامیاب"
                value={selectedProvince.passed.toLocaleString('fa-IR')}
                icon="✅"
                color="green"
              />
              <SimpleKpiCard
                title="نرخ کامیابی"
                value={selectedProvince.rate}
                icon="📈"
                color="purple"
              />
              <SimpleKpiCard
                title="میانگین نمره"
                value={selectedProvince.avgScore.toLocaleString('fa-IR')}
                icon="📝"
                color="amber"
              />
            </div>

            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-gray-800">برترین مکتب:</span> {selectedProvince.topSchool}
              </p>
            </div>
          </div>
        )}

        {/* Summary KPI Cards */}
        {!selectedProvince && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-10 lg:mb-12">
            <SimpleKpiCard
              title="مجموع اشتراک‌کنندگان"
              value={totalApplicants.toLocaleString('fa-IR')}
              icon="👥"
              color="blue"
            />
            <SimpleKpiCard
              title="مجموع کامیابان"
              value={totalPassed.toLocaleString('fa-IR')}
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
        )}

        {/* Province Table */}
        <div className="bg-gradient-to-br from-green-100 to-sky-100 rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 mb-6 sm:mb-8 lg:mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">نقشه تعاملی ولایات افغانستان</h2>
              <p className="text-gray-500 text-sm mt-1">
                {selectedProvince
                  ? `ولایت انتخاب شده: ${selectedProvince.faName}`
                  : 'برای مشاهده جزئیات، یک ولایت را روی نقشه انتخاب کنید'}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <AfghanistanMap
              className="w-full min-w-[600px]"
              onProvinceClick={(provinceKey) => {
                const nextProvince = selectedProvinceKey === provinceKey ? '' : provinceKey;
                if (nextProvince) {
                  setSearchParams({ province: nextProvince });
                  return;
                }
                setSearchParams({});
              }}
              selectedProvince={selectedProvinceKey}
              provinceData={Object.fromEntries(
                ALL_PROVINCES.map((province) => [
                  province.province,
                  { faName: province.faName, rate: parseFloat(province.rate) },
                ])
              )}
            />
          </div>
        </div>

        {/* Province Table */}
        <div className="relative bg-gradient-to-br from-green-100 to-sky-100 rounded-2xl shadow-md border border-gray-100 p-4 sm:p-6 lg:p-8 overflow-hidden">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6">نتایج بر اساس ولایات</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="text-right py-3 px-3 sm:py-4 sm:px-4 font-semibold text-gray-700">درجه</th>
                  <th className="text-right py-3 px-3 sm:py-4 sm:px-4 font-semibold text-gray-700 cursor-pointer select-none" onClick={() => handleSort('faName')}>
                    <span className="flex items-center">ولایت <SortIcon col="faName" /></span>
                  </th>
                  <th className="text-right py-3 px-3 sm:py-4 sm:px-4 font-semibold text-gray-700 cursor-pointer select-none" onClick={() => handleSort('applicants')}>
                    <span className="flex items-center">اشتراک‌کنندگان <SortIcon col="applicants" /></span>
                  </th>
                  <th className="text-right py-3 px-3 sm:py-4 sm:px-4 font-semibold text-gray-700 cursor-pointer select-none" onClick={() => handleSort('passed')}>
                    <span className="flex items-center">کامیاب <SortIcon col="passed" /></span>
                  </th>
                  <th className="text-right py-3 px-3 sm:py-4 sm:px-4 font-semibold text-gray-700 cursor-pointer select-none" onClick={() => handleSort('rate')}>
                    <span className="flex items-center">نرخ کامیابی <SortIcon col="rate" /></span>
                  </th>
                  <th className="text-right py-3 px-3 sm:py-4 sm:px-4 font-semibold text-gray-700 cursor-pointer select-none" onClick={() => handleSort('avgScore')}>
                    <span className="flex items-center">میانگین نمره <SortIcon col="avgScore" /></span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedProvinces.map((data, index) => {
                  const isSelected = selectedProvince?.province === data.province;
                  return (
                    <tr
                      key={index}
                      className={`border-b border-gray-100 transition-colors cursor-pointer ${
                        isSelected ? 'bg-blue-50' : 'hover:bg-gray-50'
                      }`}
                      onClick={() => setSearchParams({ province: data.province })}
                    >
                      <td className="py-3 px-3 sm:py-4 sm:px-4">
                        <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                          rankMap[data.province] <= 3 ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {rankMap[data.province].toLocaleString('fa-IR')}
                        </span>
                      </td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4 font-medium text-gray-900">{data.faName}</td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4 text-gray-600 tabular-nums">{data.applicants.toLocaleString('fa-IR')}</td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4 text-gray-600 tabular-nums">{data.passed.toLocaleString('fa-IR')}</td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          parseFloat(data.rate) >= 40 ? 'bg-green-100 text-green-800' :
                          parseFloat(data.rate) >= 35 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {data.rate}
                        </span>
                      </td>
                      <td className="py-3 px-3 sm:py-4 sm:px-4 text-gray-900 font-semibold tabular-nums">{data.avgScore.toLocaleString('fa-IR')}</td>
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

export default ProvinceAnalysisPage;
